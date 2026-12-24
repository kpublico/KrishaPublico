import fs from 'node:fs';
import path from 'node:path';

/**
 * Generates a clean, valid, zero-dependency PDF CV at public/Krisha-Arellano-Publico-CV.pdf
 * Replace this file directly with your final designed CV PDF anytime.
 */
function escapePdfText(str) {
  return str.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
}

const lines = [
  { text: 'KRISHA ARELLANO PUBLICO', size: 19, bold: true, gap: 22, color: '0.06 0.11 0.17' },
  { text: 'PROGRAMMER | EDUCATOR | IT PROFESSIONAL | PART-TIME FACULTY MEMBER', size: 9, bold: true, gap: 15, color: '0.11 0.19 0.28' },
  { text: 'Cagayan State University - Aparri  |  publicokrisha5@gmail.com  |  github.com/kpublico', size: 8.5, bold: false, gap: 18, color: '0.32 0.39 0.47' },

  { text: 'PROFESSIONAL SUMMARY', size: 11, bold: true, gap: 14, color: '0.11 0.19 0.28' },
  { text: 'Graduate of Bachelor of Science in Information Technology, major in Programming, from Cagayan State', size: 9.5, bold: false, gap: 13 },
  { text: 'University - Aparri. Currently serving as a Part-Time Faculty Member at the College of Information and', size: 9.5, bold: false, gap: 13 },
  { text: 'Computing Sciences while pursuing a Master of Science in Information Technology (MSIT). Passionate about', size: 9.5, bold: false, gap: 13 },
  { text: 'programming, software development, database management, research, and educational technology.', size: 9.5, bold: false, gap: 18 },

  { text: 'EDUCATION', size: 11, bold: true, gap: 14, color: '0.11 0.19 0.28' },
  { text: 'Master of Science in Information Technology (MSIT) - Currently Pursuing', size: 9.5, bold: true, gap: 13 },
  { text: 'Bachelor of Science in Information Technology, major in Programming - Graduated May 2026', size: 9.5, bold: true, gap: 13 },
  { text: 'Cagayan State University - Aparri (Magna Cum Laude, Batch Valedictorian)', size: 9.5, bold: false, gap: 13 },
  { text: 'Senior High School - STEM Strand - Graduated July 2022 (With Highest Honors, Batch Valedictorian)', size: 9.5, bold: false, gap: 13 },
  { text: 'Camalaniugan National High School - Dugo, Camalaniugan, Cagayan', size: 9, bold: false, gap: 18, color: '0.32 0.39 0.47' },

  { text: 'EXPERIENCE & LEADERSHIP', size: 11, bold: true, gap: 14, color: '0.11 0.19 0.28' },
  { text: 'Part-Time Faculty Member - College of Information and Computing Sciences, CSU - Aparri', size: 9.5, bold: true, gap: 13 },
  { text: '  - Teaching Information Technology subjects and preparing instructional materials and presentations.', size: 9.5, bold: false, gap: 13 },
  { text: '  - Guiding students in programming, technical activities, and practical laboratory exercises.', size: 9.5, bold: false, gap: 15 },
  { text: 'Student Leadership Experience - Cagayan State University - Aparri', size: 9.5, bold: true, gap: 13 },
  { text: '  - College Student Council President (AY 2025-2026) and Former College Student Council Governor.', size: 9.5, bold: false, gap: 13 },
  { text: '  - Student organization leadership and campus-wide event coordination.', size: 9.5, bold: false, gap: 18 },

  { text: 'TECHNICAL SKILLS', size: 11, bold: true, gap: 14, color: '0.11 0.19 0.28' },
  { text: 'Programming: Java, C#, PHP, JavaScript, HTML, CSS', size: 9.5, bold: false, gap: 13 },
  { text: 'Database: MySQL, Firebase', size: 9.5, bold: false, gap: 13 },
  { text: 'Development: Laravel, Flutter, Responsive Web Development, Mobile Application Development', size: 9.5, bold: false, gap: 13 },
  { text: 'Other: UI/UX Design, Database Management, System Analysis & Design, Research & Technical Documentation, Teaching', size: 9.5, bold: false, gap: 18 },

  { text: 'FEATURED PROJECTS', size: 11, bold: true, gap: 14, color: '0.11 0.19 0.28' },
  { text: 'MannalonApp (Laravel, PHP, MySQL, JavaScript, HTML, CSS)', size: 9.5, bold: true, gap: 13 },
  { text: '  Web-based, mobile-responsive agricultural platform supporting rice farmers in Aparri, Cagayan with farm', size: 9.5, bold: false, gap: 13 },
  { text: '  management, agricultural information, market price monitoring, weather updates, and AI-assisted inquiries.', size: 9.5, bold: false, gap: 15 },
  { text: 'TreeSure (Flutter, Firebase, Dart)', size: 9.5, bold: true, gap: 13 },
  { text: '  Tree Inventory, Monitoring, and Management System supporting mapping, identification, and sustainability.', size: 9.5, bold: false, gap: 18 },

  { text: 'ACHIEVEMENTS, HONORS & CERTIFICATIONS', size: 11, bold: true, gap: 14, color: '0.11 0.19 0.28' },
  { text: '  - Magna Cum Laude Graduate  |  Batch Valedictorian  |  Civil Service Examination - Professional Level', size: 9.5, bold: false, gap: 13 },
  { text: '  - Ten Outstanding Students of the Philippines - Region 2  |  Most Outstanding Campus Student Leader', size: 9.5, bold: false, gap: 13 },
  { text: '  - Best Research Paper - CSU IT Uniwide  |  Best Poster Champion - IT Research Colloquium 2025', size: 9.5, bold: false, gap: 13 },
  { text: '  - First Runner-Up - Best Innovative Pitching  |  Malaysia International Cultural Exchange Program', size: 9.5, bold: false, gap: 13 },
];

let y = 748;
const streamParts = [
  // Top Midnight Navy accent bar
  '0.06 0.11 0.17 rg 48 776 516 4 re f',
];

for (const line of lines) {
  const font = line.bold ? '/F2' : '/F1';
  const color = line.color || '0.10 0.14 0.18';
  streamParts.push(
    `BT ${font} ${line.size} Tf ${color} rg 48 ${y} Td (${escapePdfText(line.text)}) Tj ET`
  );
  y -= line.gap;
}

streamParts.push(
  'BT /F1 8 Tf 0.42 0.49 0.56 rg 48 36 Td (Krisha Arellano Publico | Portfolio: https://kpublico.github.io/KrishaPublico/) Tj ET'
);

const streamContent = streamParts.join('\n');

const objects = [
  '1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj',
  '2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj',
  '3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >> endobj',
  '4 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj',
  '5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >> endobj',
  `6 0 obj << /Length ${Buffer.byteLength(streamContent, 'utf8')} >> stream\n${streamContent}\nendstream endobj`,
];

let pdf = '%PDF-1.4\n';
const offsets = [0];
for (const obj of objects) {
  offsets.push(Buffer.byteLength(pdf, 'utf8'));
  pdf += obj + '\n';
}

const xrefOffset = Buffer.byteLength(pdf, 'utf8');
pdf += `xref\n0 ${objects.length + 1}\n`;
pdf += '0000000000 65535 f \n';
for (let i = 1; i < offsets.length; i++) {
  pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
}

pdf += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

const outPath = path.resolve('public', 'Krisha-Arellano-Publico-CV.pdf');
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, pdf, 'binary');
console.log('Generated CV PDF at:', outPath);
