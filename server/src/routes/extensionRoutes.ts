import { Router } from 'express';
import {
  createExtension,
  deleteExtension,
  getExtensionById,
  getExtensions,
  rebuildExtension,
  downloadExtensionZip,
} from '../controllers/extensionController';

const router = Router();

router.post('/', createExtension);
router.get('/', getExtensions);
router.get('/:id', getExtensionById);
router.post('/:id/rebuild', rebuildExtension);
router.delete('/:id', deleteExtension);
router.get('/:id/download', downloadExtensionZip);

export default router;
