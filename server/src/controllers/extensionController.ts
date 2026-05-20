import { Request, Response } from 'express';
import path from 'path';
import fs from 'fs';
import Extension from '../models/Extension';
import { generateExtensionAssets } from '../services/aiGeneratorService';
import { buildExtensionZip } from '../services/filePackageService';
import { sanitizeGeneratedAssets, validateGeneratedStructure } from '../utils/validation';

// Controller layer: handles request flow, AI generation orchestration, manifest validation, ZIP packaging, and database persistence.
const TEMP_ROOT = path.join(__dirname, '../../tmp');

export async function createExtension(req: Request, res: Response) {
  const { prompt, template } = req.body;
  if (!prompt || typeof prompt !== 'string') {
    return res.status(400).json({ error: 'Prompt is required and must be a string' });
  }

  const effectivePrompt = template ? `${template}\n\n${prompt}` : prompt;
  const record = new Extension({ prompt: effectivePrompt, name: 'Generating...', files: {}, zipPath: 'pending', status: 'BUILDING' });

  await record.save();

  try {
    const generated = await generateExtensionAssets(effectivePrompt);
    sanitizeGeneratedAssets(generated);
    validateGeneratedStructure(generated);

    const name = generated['manifest.json'] ? extractExtensionName(generated['manifest.json']) : `Extension-${record.id}`;
    const zipPath = await buildExtensionZip(record.id, generated, TEMP_ROOT);

    record.name = name;
    record.files = generated;
    record.zipPath = zipPath;
    record.status = 'READY';
    await record.save();

    return res.status(201).json({ id: record.id, name, status: record.status });
  } catch (error: any) {
    record.status = 'FAILED';
    await record.save();
    return res.status(500).json({ error: error.message || 'Generation failed' });
  }
}

export async function getExtensions(_req: Request, res: Response) {
  const query = _req.query.q ? String(_req.query.q) : '';
  const filters = query
    ? { $or: [{ prompt: { $regex: query, $options: 'i' } }, { name: { $regex: query, $options: 'i' } }] }
    : {};
  const extensions = await Extension.find(filters).sort({ createdAt: -1 }).lean();
  res.json(extensions);
}

export async function getExtensionById(req: Request, res: Response) {
  const { id } = req.params;
  const extension = await Extension.findById(id).lean();
  if (!extension) {
    return res.status(404).json({ error: 'Extension not found' });
  }
  res.json(extension);
}

export async function rebuildExtension(req: Request, res: Response) {
  const { id } = req.params;
  const extension = await Extension.findById(id);
  if (!extension) {
    return res.status(404).json({ error: 'Extension not found' });
  }

  try {
    extension.status = 'BUILDING';
    await extension.save();

    const generated = await generateExtensionAssets(extension.prompt);
    sanitizeGeneratedAssets(generated);
    validateGeneratedStructure(generated);

    const zipPath = await buildExtensionZip(extension.id, generated, TEMP_ROOT);
    extension.files = generated;
    extension.zipPath = zipPath;
    extension.status = 'READY';
    await extension.save();

    res.json({ id: extension.id, status: extension.status });
  } catch (error: any) {
    extension.status = 'FAILED';
    await extension.save();
    res.status(500).json({ error: error.message || 'Rebuild failed' });
  }
}

export async function deleteExtension(req: Request, res: Response) {
  const { id } = req.params;
  const extension = await Extension.findById(id);
  if (!extension) {
    return res.status(404).json({ error: 'Extension not found' });
  }

  await Extension.deleteOne({ _id: id });
  if (extension.zipPath && fs.existsSync(extension.zipPath)) {
    fs.unlinkSync(extension.zipPath);
  }
  res.json({ success: true });
}

export async function downloadExtensionZip(req: Request, res: Response) {
  const { id } = req.params;
  const extension = await Extension.findById(id).lean();
  if (!extension || !extension.zipPath) {
    return res.status(404).json({ error: 'ZIP not found' });
  }

  res.download(extension.zipPath, `${extension.name || 'extensio'}.zip`);
}

function extractExtensionName(manifestJson: string) {
  try {
    const manifest = JSON.parse(manifestJson);
    if (typeof manifest.name === 'string') {
      return manifest.name;
    }
  } catch (_error) {
    // fallback name
  }
  return `Chrome Extension ${Date.now()}`;
}
