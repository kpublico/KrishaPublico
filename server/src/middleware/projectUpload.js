import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import multer from 'multer';
import { UPLOADS_ROOT } from './upload.js';

export const PROJECT_IMAGES_DIR = path.join(UPLOADS_ROOT, 'projects', 'images');
export const PROJECT_DOCS_DIR = path.join(UPLOADS_ROOT, 'projects', 'documents');
export const PROJECT_ARCHIVES_DIR = path.join(UPLOADS_ROOT, 'projects', 'archives');

fs.mkdirSync(PROJECT_IMAGES_DIR, { recursive: true });
fs.mkdirSync(PROJECT_DOCS_DIR, { recursive: true });
fs.mkdirSync(PROJECT_ARCHIVES_DIR, { recursive: true });

const ALLOWED_IMAGE_EXT = new Set(['.jpg', '.jpeg', '.png', '.webp']);
const ALLOWED_IMAGE_MIME = new Set(['image/jpeg', 'image/jpg', 'image/png', 'image/webp']);

const ALLOWED_DOC_EXT = new Set(['.pdf', '.doc', '.docx', '.ppt', '.pptx']);
const ALLOWED_DOC_MIME = new Set([
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.ms-powerpoint',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  'application/octet-stream',
]);

const ALLOWED_ARCHIVE_EXT = new Set(['.zip']);
const ALLOWED_ARCHIVE_MIME = new Set([
  'application/zip',
  'application/x-zip-compressed',
  'multipart/x-zip',
  'application/octet-stream',
]);

const MAX_PROJECT_FILE_BYTES = 50 * 1024 * 1024; // 50 MB for source code ZIPs

function sanitizeBaseName(originalName) {
  const base = path.basename(originalName, path.extname(originalName));
  return (
    base
      .toLowerCase()
      .replace(/[^a-z0-9-_]+/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 40) || 'project-file'
  );
}

const storage = multer.diskStorage({
  destination: (_req, file, cb) => {
    if (file.fieldname === 'thumbnail' || file.fieldname === 'images') {
      return cb(null, PROJECT_IMAGES_DIR);
    }
    if (file.fieldname === 'archives') {
      return cb(null, PROJECT_ARCHIVES_DIR);
    }
    return cb(null, PROJECT_DOCS_DIR);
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

  if (file.fieldname === 'thumbnail' || file.fieldname === 'images') {
    if (!ALLOWED_IMAGE_EXT.has(ext) || !ALLOWED_IMAGE_MIME.has(mime)) {
      return cb(new Error('Project images must be JPG, JPEG, PNG, or WEBP.'));
    }
    return cb(null, true);
  }

  if (file.fieldname === 'documents') {
    if (!ALLOWED_DOC_EXT.has(ext) || !ALLOWED_DOC_MIME.has(mime)) {
      return cb(new Error('Project documents must be PDF, DOC, DOCX, PPT, or PPTX.'));
    }
    return cb(null, true);
  }

  if (file.fieldname === 'archives') {
    if (!ALLOWED_ARCHIVE_EXT.has(ext) || !ALLOWED_ARCHIVE_MIME.has(mime)) {
      return cb(new Error('Source code archives must be .ZIP files.'));
    }
    return cb(null, true);
  }

  return cb(new Error('Unexpected upload field.'));
};

export const uploadProjectAssets = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: MAX_PROJECT_FILE_BYTES,
    files: 16,
  },
}).fields([
  { name: 'thumbnail', maxCount: 1 },
  { name: 'images', maxCount: 8 },
  { name: 'documents', maxCount: 6 },
  { name: 'archives', maxCount: 2 },
]);

export function toProjectPublicPath(file) {
  if (file.fieldname === 'thumbnail' || file.fieldname === 'images') {
    return `/uploads/projects/images/${file.filename}`;
  }
  if (file.fieldname === 'archives') {
    return `/uploads/projects/archives/${file.filename}`;
  }
  return `/uploads/projects/documents/${file.filename}`;
}
