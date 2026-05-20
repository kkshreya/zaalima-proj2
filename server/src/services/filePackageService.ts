import fs from 'fs';
import path from 'path';
import os from 'os';
import archiver from 'archiver';

export async function buildExtensionZip(id: string, files: Record<string, string>, rootDir: string) {
  const tempDirectory = path.join(rootDir, id);
  const zipFilePath = path.join(rootDir, `${id}.zip`);
  await fs.promises.mkdir(tempDirectory, { recursive: true });

  await Promise.all(
    Object.entries(files).map(([name, content]) => {
      return fs.promises.writeFile(path.join(tempDirectory, name), content, 'utf-8');
    })
  );

  await createZipFromDirectory(tempDirectory, zipFilePath);

  return zipFilePath;
}

async function createZipFromDirectory(sourceDir: string, zipFilePath: string) {
  return new Promise<void>((resolve, reject) => {
    const output = fs.createWriteStream(zipFilePath);
    const archive = archiver('zip', { zlib: { level: 9 } });

    output.on('close', () => resolve());
    archive.on('error', (err) => reject(err));

    archive.pipe(output);
    archive.directory(sourceDir, false);
    archive.finalize();
  });
}
