import { jsPDF } from 'jspdf';
import { siteConfig } from '../data/portfolioData';

const NAVY = [16, 28, 44];     // #101C2C
const SLATE = [28, 48, 72];    // #1C3048
const STEEL = [143, 168, 195]; // #8FA8C3
const SILVER = [199, 208, 218];// #C7D0DA
const BODY = [40, 52, 68];
const MUTED = [95, 110, 126];

const PAGE_W = 210; // A4 width (mm)
const PAGE_H = 297; // A4 height (mm)
const MARGIN_X = 16;
const CONTENT_W = PAGE_W - MARGIN_X * 2;
const TOP_Y = 18;
const BOTTOM_LIMIT = PAGE_H - 18;

async function fetchLivePortfolioExtras() {
  let activities = [];
  let projects = [];

  try {
    const apiBase = `${(import.meta.env.VITE_API_URL || '').replace(/\/$/, '')}/api`;
    const [actRes, projRes] = await Promise.all([
      fetch(`${apiBase}/activities`, { credentials: 'include' }).then((r) => (r.ok ? r.json() : null)),
      fetch(`${apiBase}/projects`, { credentials: 'include' }).then((r) => (r.ok ? r.json() : null)),
    ]);
    if (actRes?.activities?.length) activities = actRes.activities;
    if (projRes?.projects?.length) projects = projRes.projects;
  } catch {
    // Fallback to static snapshot on GitHub Pages
  }

  if (activities.length === 0) {
    try {
      const snap = await fetch('./data/masters-snapshot.json').then((r) => (r.ok ? r.json() : null));
      if (snap?.activities?.length) activities = snap.activities;
    } catch {
      // Optional
    }
  }

  if (projects.length === 0) {
    projects = siteConfig.projects.map((p) => ({
      title: p.name,
      full_title: p.fullTitle,
      category: p.category,
      description: p.shortDescription,
      technologies: (p.technologies || []).join(', '),
      github_url: p.githubUrl || null,
      live_url: null,
    }));
  }

  return { activities, projects };
}

function formatDateLabel(raw) {
  if (!raw) return '';
  const ymd = String(raw).slice(0, 10);
  const parsed = new Date(`${ymd}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return String(raw);
  return parsed.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

export async function buildCvPdfDoc() {
  const { activities, projects } = await fetchLivePortfolioExtras();
  const doc = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait' });

  let y = 0;

  const ensureSpace = (neededMm) => {
    if (y + neededMm > BOTTOM_LIMIT) {
      doc.addPage();
      y = TOP_Y + 4;
    }
  };

  const drawWrapped = (text, size, color, fontStyle = 'normal', lineHeight = 4.6, indent = 0) => {
    if (!text) return;
    doc.setFont('helvetica', fontStyle);
    doc.setFontSize(size);
    doc.setTextColor(...color);
    const lines = doc.splitTextToSize(String(text), CONTENT_W - indent);
    for (const line of lines) {
      ensureSpace(lineHeight + 1);
      doc.text(line, MARGIN_X + indent, y);
      y += lineHeight;
    }
  };

  const drawSectionHeading = (title) => {
    ensureSpace(16); // Never orphan a heading at bottom of page
    y += 4.5;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(...NAVY);
    doc.text(title.toUpperCase(), MARGIN_X, y);
    y += 2;
    doc.setDrawColor(...STEEL);
    doc.setLineWidth(0.5);
    doc.line(MARGIN_X, y, MARGIN_X + CONTENT_W, y);
    y += 5;
  };

  // ---- TOP ACCENT BAR & PROFESSIONAL HEADER ----
  doc.setFillColor(...NAVY);
  doc.rect(0, 0, PAGE_W, 5.5, 'F');
  doc.setFillColor(...STEEL);
  doc.rect(0, 5.5, PAGE_W, 1.1, 'F');

  y = 18;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(21);
  doc.setTextColor(...NAVY);
  doc.text(siteConfig.brand.fullName.toUpperCase(), MARGIN_X, y);
  y += 6.2;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.8);
  doc.setTextColor(...SLATE);
  doc.text('PROGRAMMER  |  EDUCATOR  |  IT PROFESSIONAL  |  PART-TIME FACULTY MEMBER', MARGIN_X, y);
  y += 5.5;

  // Contact strip
  const email = siteConfig.contact.emailPlaceholder;
  const phone = siteConfig.personalInfo.contactNumber;
  const location = siteConfig.brand.location;
  const linkedin = siteConfig.contact.socials.find((s) => s.id === 'linkedin')?.href || '';
  const github = siteConfig.contact.socials.find((s) => s.id === 'github')?.href || '';

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.4);
  doc.setTextColor(...MUTED);
  doc.text(`${location}   |   ${phone}   |   ${email}`, MARGIN_X, y);
  y += 4.3;
  const linksLine = [
    github ? `GitHub: ${github.replace(/^https?:\/\//, '')}` : '',
    linkedin ? `LinkedIn: ${linkedin.replace(/^https?:\/\//, '')}` : '',
  ]
    .filter(Boolean)
    .join('   |   ');
  if (linksLine) {
    doc.text(linksLine, MARGIN_X, y);
    y += 4;
  }

  doc.setDrawColor(...SILVER);
  doc.setLineWidth(0.35);
  doc.line(MARGIN_X, y, MARGIN_X + CONTENT_W, y);
  y += 2;

  // ---- PROFESSIONAL SUMMARY ----
  drawSectionHeading('Professional Summary');
  siteConfig.about.paragraphs.forEach((p, idx) => {
    drawWrapped(p, 9.2, BODY, 'normal', 4.6);
    if (idx < siteConfig.about.paragraphs.length - 1) y += 1.5;
  });

  // ---- EDUCATIONAL BACKGROUND ----
  drawSectionHeading('Educational Background');
  for (const edu of siteConfig.education) {
    ensureSpace(14);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...NAVY);
    doc.text(edu.degree, MARGIN_X, y);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.3);
    doc.setTextColor(...MUTED);
    doc.text(edu.period || edu.status || '', PAGE_W - MARGIN_X, y, { align: 'right' });
    y += 4.2;

    doc.setFont('helvetica', 'italic');
    doc.setFontSize(8.6);
    doc.setTextColor(...SLATE);
    doc.text(edu.institution, MARGIN_X, y);
    y += 4.2;

    if (edu.highlights?.length) {
      drawWrapped(`Highlights: ${edu.highlights.join('  •  ')}`, 8.4, MUTED, 'normal', 4.1, 2);
    }
    y += 2;
  }

  // ---- PROFESSIONAL EXPERIENCE ----
  const facultyExp = siteConfig.experience.find((e) => e.id === 'faculty');
  if (facultyExp) {
    drawSectionHeading('Professional Experience');
    ensureSpace(18);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.6);
    doc.setTextColor(...NAVY);
    doc.text(facultyExp.role, MARGIN_X, y);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.3);
    doc.setTextColor(...MUTED);
    doc.text(facultyExp.period || '', PAGE_W - MARGIN_X, y, { align: 'right' });
    y += 4.2;

    doc.setFont('helvetica', 'italic');
    doc.setFontSize(8.6);
    doc.setTextColor(...SLATE);
    doc.text(`${facultyExp.organization}, ${facultyExp.institution}`, MARGIN_X, y);
    y += 4.6;

    for (const item of facultyExp.responsibilities || []) {
      drawWrapped(`•  ${item}`, 8.8, BODY, 'normal', 4.3, 2);
    }
  }

  // ---- LEADERSHIP & ORGANIZATIONAL EXPERIENCE ----
  const leadershipExp = siteConfig.experience.find((e) => e.id === 'leadership');
  if (leadershipExp) {
    drawSectionHeading('Leadership & Organizational Experience');
    ensureSpace(16);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.6);
    doc.setTextColor(...NAVY);
    doc.text(leadershipExp.role, MARGIN_X, y);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.3);
    doc.setTextColor(...MUTED);
    doc.text(leadershipExp.period || '', PAGE_W - MARGIN_X, y, { align: 'right' });
    y += 4.2;

    doc.setFont('helvetica', 'italic');
    doc.setFontSize(8.6);
    doc.setTextColor(...SLATE);
    doc.text(`${leadershipExp.organization}, ${leadershipExp.institution}`, MARGIN_X, y);
    y += 4.6;

    for (const item of leadershipExp.responsibilities || []) {
      drawWrapped(`•  ${item}`, 8.8, BODY, 'normal', 4.3, 2);
    }
  }

  // ---- TECHNICAL SKILLS ----
  drawSectionHeading('Technical Skills');
  for (const cat of siteConfig.skillCategories) {
    ensureSpace(7);
    const label = `${cat.title}: `;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.9);
    doc.setTextColor(...NAVY);
    doc.text(label, MARGIN_X, y);
    const labelW = doc.getTextWidth(label);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.9);
    doc.setTextColor(...BODY);
    const skillLines = doc.splitTextToSize(cat.skills.join(', '), CONTENT_W - labelW);
    skillLines.forEach((line, idx) => {
      if (idx > 0) ensureSpace(4.4);
      doc.text(line, MARGIN_X + (idx === 0 ? labelW : 2), y);
      y += 4.4;
    });
    y += 0.8;
  }

  // ---- PROJECTS & RESEARCH ----
  if (projects.length > 0) {
    drawSectionHeading('Projects & Research');
    for (const proj of projects) {
      ensureSpace(16);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(...NAVY);
      doc.text(proj.title || proj.name, MARGIN_X, y);

      if (proj.category) {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8.2);
        doc.setTextColor(...MUTED);
        doc.text(proj.category, PAGE_W - MARGIN_X, y, { align: 'right' });
      }
      y += 4.2;

      if (proj.technologies) {
        drawWrapped(`Technologies: ${proj.technologies}`, 8.3, SLATE, 'italic', 4.0);
      }
      if (proj.description) {
        drawWrapped(proj.description, 8.6, BODY, 'normal', 4.2);
      }
      const links = [proj.live_url, proj.github_url].filter(Boolean).join('  |  ');
      if (links) {
        drawWrapped(links, 7.9, MUTED, 'normal', 3.9);
      }
      y += 2;
    }
  }

  // ---- AWARDS & RECOGNITIONS ----
  if (siteConfig.achievements?.length) {
    drawSectionHeading('Awards & Recognitions');
    for (const ach of siteConfig.achievements) {
      ensureSpace(8);
      drawWrapped(`•  ${ach.title} — ${ach.detail}`, 8.7, BODY, 'normal', 4.2, 1.5);
    }
  }

  // ---- CERTIFICATIONS & TRAININGS ----
  if (siteConfig.certifications?.length) {
    drawSectionHeading('Certifications, Eligibilities & Conferences');
    for (const cert of siteConfig.certifications) {
      ensureSpace(8);
      const meta = [cert.issuer, cert.date].filter(Boolean).join(' · ');
      drawWrapped(`•  ${cert.title}${meta ? ` (${meta})` : ''}`, 8.5, BODY, 'normal', 4.1, 1.5);
    }
  }

  // ---- MASTER'S ACADEMIC ACTIVITIES ----
  if (activities.length > 0) {
    drawSectionHeading("Master's Academic Activities (MSIT)");
    for (const act of activities) {
      ensureSpace(10);
      const meta = [act.subject_name, formatDateLabel(act.activity_date)].filter(Boolean).join(' · ');
      drawWrapped(`•  ${act.title}${meta ? ` — ${meta}` : ''}`, 8.7, BODY, 'normal', 4.2, 1.5);
      if (act.description) {
        drawWrapped(act.description, 8.2, MUTED, 'normal', 3.9, 5);
      }
    }
  }

  // ---- CONSISTENT RUNNING HEADER (Pages 2+) & FOOTER WITH PAGE NUMBERS ----
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p += 1) {
    doc.setPage(p);

    if (p > 1) {
      doc.setFillColor(...NAVY);
      doc.rect(0, 0, PAGE_W, 2.2, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.8);
      doc.setTextColor(...MUTED);
      doc.text(`${siteConfig.brand.fullName} — Curriculum Vitae`, MARGIN_X, 10);
      doc.setDrawColor(...SILVER);
      doc.setLineWidth(0.25);
      doc.line(MARGIN_X, 12, MARGIN_X + CONTENT_W, 12);
    }

    doc.setDrawColor(...SILVER);
    doc.setLineWidth(0.25);
    doc.line(MARGIN_X, PAGE_H - 12, MARGIN_X + CONTENT_W, PAGE_H - 12);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.8);
    doc.setTextColor(...MUTED);
    const portfolioOrigin =
      typeof window !== 'undefined' && window.location?.origin
        ? window.location.origin
        : 'https://krishapublico.pages.dev';
    doc.text(`Portfolio: ${portfolioOrigin}`, MARGIN_X, PAGE_H - 7.5);
    doc.text(`Page ${p} of ${totalPages}`, PAGE_W - MARGIN_X, PAGE_H - 7.5, {
      align: 'right',
    });
  }

  return doc;
}

export async function createCvArtifact() {
  const doc = await buildCvPdfDoc();
  const blob = doc.output('blob');
  const blobUrl = URL.createObjectURL(blob);
  const arrayBuffer = await blob.arrayBuffer();
  const numPages = doc.getNumberOfPages();
  return { blob, blobUrl, arrayBuffer, numPages };
}

export async function downloadGeneratedCv() {
  const doc = await buildCvPdfDoc();
  doc.save('Krisha_Publico_CV.pdf');
}

export async function createCvBlobUrl() {
  const doc = await buildCvPdfDoc();
  const blob = doc.output('blob');
  return URL.createObjectURL(blob);
}
