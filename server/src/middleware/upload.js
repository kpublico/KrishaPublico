import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import multer from 'multer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const UPLOADS_ROOT = path.resolve(__dirname, '../../uploads');
export const IMAGES_DIR = path.join(UPLOADS_ROOT, 'images');
export const DOCS_DIR = path.join(UPLOADS_ROOT, 'documents');

fs.mkdirSync(IMAGES_DIR, { recursive: true });
fs.mkdirSync(DOCS_DIR, { recursive: true });

export const ALLOWED_IMAGE_EXT = new Set(['.jpg', '.jpeg', '.png', '.webp']);
export const ALLOWED_IMAGE_MIME = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
]);

export const ALLOWED_DOC_EXT = new Set([
  '.pdf',
  '.doc',
  '.docx',
  '.ppt',
  '.pptx',
  '.xls',
  '.xlsx',
  '.csv',
  '.txt',
  '.rtf',
  '.zip',
]);
export const ALLOWED_DOC_MIME = new Set([
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.ms-powerpoint',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  'application/vnd.ms-excel',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'text/csv',
  'text/plain',
  'application/rtf',
  'text/rtf',
  'application/zip',
  'application/x-zip-compressed',
  'application/octet-stream', // fallback when some browsers omit MIME; still checked by extension
]);

const MAX_MB = Number(process.env.MAX_FILE_SIZE_MB || 10);
export const MAX_FILE_BYTES = MAX_MB * 1024 * 1024;

function sanitizeBaseName(originalName) {
  const base = path.basename(originalName, path.extname(originalName));
  return base
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 40) || 'file';
}

const storage = multer.diskStorage({
  destination: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (file.fieldname === 'images' || ALLOWED_IMAGE_EXT.has(ext)) {
      cb(null, IMAGES_DIR);
    } else {
      cb(null, DOCS_DIR);
    }
  },
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const safeBase = sanitizeBaseName(file.originalname);
    const unique = `${Date.now()}-${crypto.randomUUID().slice(0, 8)}`;
    cb(null, `${safeBase}-${unique}${ext}`);
  },
});

const fileFilter = (_req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase();
  const mime = (file.mimetype || '').toLowerCase();

  if (file.fieldname === 'images') {
    if (!ALLOWED_IMAGE_EXT.has(ext) || !ALLOWED_IMAGE_MIME.has(mime)) {
      return cb(
        new Error('Only JPG, JPEG, PNG, and WEBP image files are permitted for photos.')
      );
    }
    return cb(null, true);
  }

  if (file.fieldname === 'documents') {
    if (!ALLOWED_DOC_EXT.has(ext) || !ALLOWED_DOC_MIME.has(mime)) {
      return cb(
        new Error(
          'Only PDF, DOC, DOCX, PPT, PPTX, XLS, XLSX, CSV, TXT, RTF, and ZIP files are permitted for documents.'
        )
      );
    }
    return cb(null, true);
  }

  return cb(new Error('Unexpected upload field.'));
};

export const uploadActivityMedia = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: MAX_FILE_BYTES,
    files: 12,
  },
}).fields([
  { name: 'images', maxCount: 8 },
  { name: 'documents', maxCount: 6 },
]);

export function toPublicPath(file) {
  const isImage = ALLOWED_IMAGE_EXT.has(path.extname(file.filename).toLowerCase());
  return isImage
    ? `/uploads/images/${file.filename}`
    : `/uploads/documents/${file.filename}`;
}

export function removeFileIfExists(publicFilePath) {
  if (!publicFilePath || !publicFilePath.startsWith('/uploads/')) return;
  const relative = publicFilePath.replace(/^\/uploads\//, '');
  const resolved = path.resolve(UPLOADS_ROOT, relative);
  if (!resolved.startsWith(UPLOADS_ROOT)) return; // path traversal guard
  try {
    if (fs.existsSync(resolved)) {
      fs.unlinkSync(resolved);
    }
  } catch (err) {
    console.warn('Warning: could not remove file:', resolved, err.message);
  }
}
