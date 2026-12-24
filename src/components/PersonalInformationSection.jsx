import React, { useMemo } from 'react';
import { Phone, User, Users } from 'lucide-react';
import { siteConfig } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';
import { Reveal } from './Reveal';

function calculateAge(isoDate) {
  if (!isoDate) return '';
  const [y, m, d] = isoDate.split('-').map(Number);
  const today = new Date();
  let age = today.getFullYear() - y;
  const monthDiff = today.getMonth() + 1 - m;
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < d)) {
    age -= 1;
  }
  return age;
}

function InfoRow({ label, value, href }) {
  return (
    <div className="py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4 border-b border-[var(--border-subtle)]/70 last:border-b-0">
      <dt className="text-sm font-bold text-[var(--text-primary)] shrink-0">{label}</dt>
      <dd className="text-sm font-normal text-[var(--text-secondary)] sm:text-right break-words">
        {href ? (
          <a
            href={href}
            className="text-[var(--text-primary)] hover:text-[var(--steel-blue)] underline decoration-[var(--steel-blue)]/60 underline-offset-4 transition-colors"
          >
            {value}
          </a>
        ) : (
          value
        )}
      </dd>
    </div>
  );
}

export function PersonalInformationSection() {
  const info = siteConfig.personalInfo;
  const age = useMemo(() => calculateAge(info.birthDateISO), [info.birthDateISO]);

  const personalRows = [
    { label: 'Date of Birth', value: info.dateOfBirth },
    { label: 'Birthplace', value: info.birthplace },
    { label: 'Age', value: String(age) },
    { label: 'Gender', value: info.gender },
    { label: 'Civil Status', value: info.civilStatus },
    { label: 'Height', value: info.height },
    { label: 'Weight', value: info.weight },
    { label: 'Citizenship', value: info.citizenship },
    { label: 'Religion', value: info.religion },
  ];

  const familyRows = [
    { label: "Father's Name", value: info.fatherName },
    { label: "Mother's Name", value: info.motherName },
  ];

  return (
    <section
      id="personal-information"
      className="section-cloud py-20 lg:py-24 relative border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Personal Profile"
          title="Personal Information"
          description="Core personal details, family background, and direct contact number."
        />

        <div className="grid lg:grid-cols-12 gap-6 items-start">
          {/* Personal Details Card */}
          <Reveal variant="fade-up" delay={60} className="lg:col-span-7">
            <article className="navy-card navy-card-interactive rounded-3xl p-6 sm:p-8">
              <div className="flex items-center gap-3 pb-4 mb-2 border-b border-[var(--border-subtle)]">
                <div className="w-10 h-10 rounded-xl bg-[var(--accent-soft)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--accent-deep)] shrink-0">
                  <User className="w-5 h-5" />
                </div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                  Personal Details
                </h3>
              </div>

              <dl className="divide-y-0">
                {personalRows.map((row) => (
                  <InfoRow key={row.label} label={row.label} value={row.value} />
                ))}
              </dl>
            </article>
          </Reveal>

          {/* Right Column: Family Background + Contact Number */}
          <div className="lg:col-span-5 space-y-6">
            <Reveal variant="fade-up" delay={120}>
              <article className="navy-card navy-card-interactive rounded-3xl p-6 sm:p-8">
                <div className="flex items-center gap-3 pb-4 mb-2 border-b border-[var(--border-subtle)]">
                  <div className="w-10 h-10 rounded-xl bg-[var(--accent-soft)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--accent-deep)] shrink-0">
                    <Users className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                    Family Background
                  </h3>
                </div>

                <dl>
                  {familyRows.map((row) => (
                    <InfoRow key={row.label} label={row.label} value={row.value} />
                  ))}
                </dl>
              </article>
            </Reveal>

            <Reveal variant="fade-up" delay={180}>
              <article className="navy-card navy-card-interactive rounded-3xl p-6 sm:p-8">
                <div className="flex items-center gap-3 pb-4 mb-2 border-b border-[var(--border-subtle)]">
                  <div className="w-10 h-10 rounded-xl bg-[var(--accent-soft)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--accent-deep)] shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                    Contact Information
                  </h3>
                </div>

                <dl>
                  <InfoRow
                    label="Contact Number"
                    value={info.contactNumber}
                    href={`tel:${info.contactNumber}`}
                  />
                </dl>
              </article>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
