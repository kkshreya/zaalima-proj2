import { Script } from 'vm';

const REQUIRED_KEYS = ['manifest.json', 'content.js', 'popup.html', 'popup.js', 'styles.css'];

export function validateGeneratedStructure(files: Record<string, string>) {
  for (const key of REQUIRED_KEYS) {
    if (!Object.prototype.hasOwnProperty.call(files, key)) {
      throw new Error(`Missing required file: ${key}`);
    }
    if (typeof files[key] !== 'string') {
      throw new Error(`Invalid file content for ${key}`);
    }
  }

  try {
    const manifest = JSON.parse(files['manifest.json']);
    if (manifest.manifest_version !== 3) {
      throw new Error('manifest.json must declare manifest_version 3');
    }
    validatePermissions(manifest);
  } catch (error: any) {
    throw new Error(`manifest.json validation failed: ${error.message}`);
  }

  validateJavaScript(files['content.js']);
  validateJavaScript(files['popup.js']);
}

export function sanitizeGeneratedAssets(files: Record<string, string>) {
  for (const [filename, content] of Object.entries(files)) {
    if (typeof content !== 'string') continue;
    if (content.match(/<script[^>]*>/i) && filename.endsWith('.html')) {
      throw new Error(`Unsafe inline script detected in ${filename}`);
    }
    if (content.includes('eval(') || content.includes('Function(') || content.includes('document.write(')) {
      throw new Error(`Dangerous JavaScript pattern detected in ${filename}`);
    }
  }
}

function validatePermissions(manifest: any) {
  const allowedPermissions = ['storage', 'activeTab', 'scripting', 'tabs', 'contextMenus', 'notifications'];
  if (Array.isArray(manifest.permissions)) {
    for (const permission of manifest.permissions) {
      if (typeof permission !== 'string' || !allowedPermissions.includes(permission)) {
        throw new Error(`Permission not allowed: ${permission}`);
      }
    }
  }
}

function validateJavaScript(source: string) {
  try {
    new Script(source);
  } catch (error: any) {
    throw new Error(`JavaScript syntax error: ${error.message}`);
  }
}
