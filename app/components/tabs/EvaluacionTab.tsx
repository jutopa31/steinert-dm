'use client';

import { useState, useCallback, useMemo } from 'react';
import { INTERROGATORIO_SECTIONS, EXAMEN_FISICO_ITEMS } from '../../data/clinicalData';

interface Props {
  checked: Set<string>;
  onToggle: (id: string) => void;
}

function CheckItem({
  id,
  text,
  isChecked,
  onToggle,
}: {
  id: string;
  text: string;
  isChecked: boolean;
  onToggle: (id: string) => void;
}) {
  return (
    <div
      className={`check-item ${isChecked ? 'checked' : ''}`}
      onClick={() => onToggle(id)}
      role="checkbox"
      aria-checked={isChecked}
      tabIndex={0}
      onKeyDown={e => (e.key === ' ' || e.key === 'Enter') && onToggle(id)}
    >
      <div className={`check-box ${isChecked ? 'is-checked' : ''}`} />
      <span className={`text-sm leading-snug select-none ${isChecked ? 'text-muted line-through' : 'text-slate'}`}>
        {text}
      </span>
    </div>
  );
}

function InterrogatorioBlock({
  section,
  checked,
  onToggle,
}: {
  section: (typeof INTERROGATORIO_SECTIONS)[0];
  checked: Set<string>;
  onToggle: (id: string) => void;
}) {
  const [open, setOpen] = useState(true);
  const checkedCount = section.items.filter(i => checked.has(i.id)).length;
  const allChecked = checkedCount === section.items.length;

  const toggle = useCallback(() => setOpen(o => !o), []);

  return (
    <div
      className="rounded-xl border overflow-hidden transition-colors"
      style={{
        borderColor: allChecked ? 'rgba(16,185,129,0.3)' : '#172840',
        background: allChecked ? 'rgba(16,185,129,0.04)' : '#101e30',
      }}
    >
      <button
        className="w-full flex items-center justify-between px-4 py-3 text-left"
        onClick={toggle}
        aria-expanded={open}
      >
        <div className="flex items-center gap-3">
          <span
            className="text-lg font-bold"
            style={{ fontFamily: 'var(--font-display)', color: allChecked ? '#10b981' : '#00ccb4' }}
          >
            {section.number}
          </span>
          <span
            className="text-base font-bold text-slate"
            style={{ fontFamily: 'var(--font-display)', letterSpacing: '0.03em' }}
          >
            {section.title.toUpperCase()}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span
            className={`text-xs font-mono px-2 py-0.5 rounded ${
              allChecked
                ? 'text-emerald bg-emerald/10'
                : checkedCount > 0
                ? 'text-teal bg-teal-dim'
                : 'text-muted'
            }`}
          >
            {checkedCount}/{section.items.length}
          </span>
          <span
            className={`text-ghost transition-transform ${open ? 'rotate-180' : ''}`}
            style={{ fontSize: '10px' }}
          >
            ▼
          </span>
        </div>
      </button>

      <div
        className="section-body"
        style={{ maxHeight: open ? `${section.items.length * 60}px` : '0', opacity: open ? 1 : 0 }}
      >
        <div className="px-3 pb-3 space-y-0.5 border-t border-rim/50">
          {section.items.map(item => (
            <CheckItem
              key={item.id}
              id={item.id}
              text={item.text}
              isChecked={checked.has(item.id)}
              onToggle={onToggle}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function ReportModal({
  checked,
  onClose,
}: {
  checked: Set<string>;
  onClose: () => void;
}) {
  const [copied, setCopied] = useState(false);

  const reportText = useMemo(() => {
    const today = new Date().toLocaleDateString('es-AR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });

    const lines: string[] = [
      'EVALUACIÓN CLÍNICA — DISTROFIA MIOTÓNICA (DM1 · Steinert)',
      `Fecha: ${today}`,
      '─────────────────────────────────────────',
    ];

    const hasInterrogatorio = INTERROGATORIO_SECTIONS.some(s =>
      s.items.some(i => checked.has(i.id))
    );

    if (hasInterrogatorio) {
      lines.push('', 'INTERROGATORIO POR SISTEMAS');
      for (const section of INTERROGATORIO_SECTIONS) {
        const present = section.items.filter(i => checked.has(i.id));
        if (present.length === 0) continue;
        lines.push('', `${section.number} ${section.title}`);
        for (const item of present) {
          lines.push(`  · ${item.shortLabel}: presente`);
        }
      }
    }

    const presentExamen = EXAMEN_FISICO_ITEMS.filter(i => checked.has(i.id));
    if (presentExamen.length > 0) {
      lines.push('', '─────────────────────────────────────────');
      lines.push('EXAMEN FÍSICO');
      for (const item of presentExamen) {
        lines.push(`  · ${item.shortLabel}: presente`);
      }
    }

    if (!hasInterrogatorio && presentExamen.length === 0) {
      return 'No hay ítems marcados aún.';
    }

    lines.push('', '─────────────────────────────────────────');
    const total =
      INTERROGATORIO_SECTIONS.reduce((acc, s) => acc + s.items.length, 0) +
      EXAMEN_FISICO_ITEMS.length;
    const checkedCount = [...checked].filter(id => id.startsWith('nm-') || id.startsWith('ca-') || id.startsWith('re-') || id.startsWith('oc-') || id.startsWith('gi-') || id.startsWith('en-') || id.startsWith('co-') || id.startsWith('fa-') || id.startsWith('ex-')).length;
    lines.push(`Ítems evaluados: ${checkedCount}/${total}`);

    return lines.join('\n');
  }, [checked]);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(reportText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      const el = document.getElementById('report-textarea') as HTMLTextAreaElement;
      el?.select();
    }
  }, [reportText]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(7,12,22,0.88)', backdropFilter: 'blur(8px)' }}
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <div
        className="w-full max-w-2xl rounded-2xl border border-rim flex flex-col"
        style={{ background: '#0d1724', maxHeight: '85vh' }}
      >
        {/* Modal header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-rim">
          <div>
            <h2
              className="text-lg font-bold text-slate"
              style={{ fontFamily: 'var(--font-display)', letterSpacing: '0.05em' }}
            >
              NOTA CLÍNICA
            </h2>
            <p className="text-xs text-muted mt-0.5">
              Ítems presentes listos para pegar en la evolución
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-muted hover:text-slate transition-colors text-2xl leading-none px-2"
          >
            ×
          </button>
        </div>

        {/* Report text */}
        <div className="flex-1 overflow-hidden p-4">
          <textarea
            id="report-textarea"
            readOnly
            value={reportText}
            className="w-full h-full resize-none rounded-lg border border-rim p-4 text-sm leading-relaxed outline-none focus:border-teal/40 transition-colors"
            style={{
              background: '#070c16',
              color: '#dde8f5',
              fontFamily: 'var(--font-mono)',
              minHeight: '320px',
            }}
          />
        </div>

        {/* Modal footer */}
        <div className="flex items-center justify-between px-5 py-4 border-t border-rim gap-3">
          <p className="text-xs text-muted">
            Solo aparecen los ítems marcados como presentes.
          </p>
          <div className="flex gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-sm text-muted border border-rim hover:border-rim-bright hover:text-slate transition-colors"
            >
              Cerrar
            </button>
            <button
              onClick={handleCopy}
              className="px-5 py-2 rounded-lg text-sm font-medium transition-all"
              style={{
                background: copied ? 'rgba(16,185,129,0.15)' : 'rgba(0,204,180,0.12)',
                border: `1px solid ${copied ? 'rgba(16,185,129,0.4)' : 'rgba(0,204,180,0.3)'}`,
                color: copied ? '#10b981' : '#00ccb4',
              }}
            >
              {copied ? '✓ Copiado' : 'Copiar texto'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function EvaluacionTab({ checked, onToggle }: Props) {
  const [showReport, setShowReport] = useState(false);
  const examenChecked = EXAMEN_FISICO_ITEMS.filter(i => checked.has(i.id)).length;

  const hasAnyChecked = useMemo(
    () =>
      INTERROGATORIO_SECTIONS.some(s => s.items.some(i => checked.has(i.id))) ||
      EXAMEN_FISICO_ITEMS.some(i => checked.has(i.id)),
    [checked]
  );

  return (
    <>
      <div className="space-y-6">
        {/* 2A — Interrogatorio */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px flex-1 bg-rim" />
            <h2
              className="text-xs font-mono text-teal uppercase px-2"
              style={{ letterSpacing: '0.15em' }}
            >
              2A · Interrogatorio por Sistemas
            </h2>
            <div className="h-px flex-1 bg-rim" />
          </div>
          <div className="space-y-2">
            {INTERROGATORIO_SECTIONS.map(section => (
              <InterrogatorioBlock
                key={section.id}
                section={section}
                checked={checked}
                onToggle={onToggle}
              />
            ))}
          </div>
        </div>

        {/* 2B — Examen físico */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px flex-1 bg-rim" />
            <h2
              className="text-xs font-mono text-teal uppercase px-2"
              style={{ letterSpacing: '0.15em' }}
            >
              2B · Examen Físico
            </h2>
            <div className="h-px flex-1 bg-rim" />
          </div>

          <div
            className="rounded-xl border border-rim p-4"
            style={{ background: '#0c1828' }}
          >
            <div className="flex items-center justify-between mb-3">
              <span
                className="text-sm font-bold text-slate"
                style={{ fontFamily: 'var(--font-display)', letterSpacing: '0.05em' }}
              >
                HALLAZGOS A BUSCAR ACTIVAMENTE
              </span>
              <span
                className={`text-xs font-mono px-2 py-0.5 rounded ${
                  examenChecked === EXAMEN_FISICO_ITEMS.length
                    ? 'text-emerald bg-emerald/10'
                    : examenChecked > 0
                    ? 'text-teal bg-teal-dim'
                    : 'text-muted'
                }`}
              >
                {examenChecked}/{EXAMEN_FISICO_ITEMS.length}
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-0.5">
              {EXAMEN_FISICO_ITEMS.map(item => (
                <div
                  key={item.id}
                  className={`check-item ${checked.has(item.id) ? 'checked' : ''}`}
                  onClick={() => onToggle(item.id)}
                  role="checkbox"
                  aria-checked={checked.has(item.id)}
                  tabIndex={0}
                  onKeyDown={e => (e.key === ' ' || e.key === 'Enter') && onToggle(item.id)}
                >
                  <div className={`check-box ${checked.has(item.id) ? 'is-checked' : ''}`} />
                  <span
                    className={`text-sm leading-snug select-none ${
                      checked.has(item.id) ? 'text-muted line-through' : 'text-slate'
                    }`}
                  >
                    {item.text}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Generate report button */}
        <div className="flex justify-end pt-2">
          <button
            onClick={() => setShowReport(true)}
            disabled={!hasAnyChecked}
            className="flex items-center gap-2.5 px-5 py-2.5 rounded-xl text-sm font-medium transition-all"
            style={{
              background: hasAnyChecked ? 'rgba(0,204,180,0.1)' : 'rgba(255,255,255,0.03)',
              border: `1px solid ${hasAnyChecked ? 'rgba(0,204,180,0.35)' : '#172840'}`,
              color: hasAnyChecked ? '#00ccb4' : '#344f6a',
              cursor: hasAnyChecked ? 'pointer' : 'not-allowed',
            }}
          >
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
              <path
                d="M3 2.5A.5.5 0 013.5 2h8a.5.5 0 01.5.5v10a.5.5 0 01-.5.5h-8A.5.5 0 013 12.5v-10zM5 5h5M5 7.5h5M5 10h3"
                stroke="currentColor"
                strokeLinecap="round"
              />
            </svg>
            Generar nota clínica
            {hasAnyChecked && (
              <span
                className="text-xs font-mono px-1.5 py-0.5 rounded"
                style={{ background: 'rgba(0,204,180,0.15)' }}
              >
                {[...INTERROGATORIO_SECTIONS.flatMap(s => s.items), ...EXAMEN_FISICO_ITEMS].filter(i => checked.has(i.id)).length} ítems
              </span>
            )}
          </button>
        </div>
      </div>

      {showReport && (
        <ReportModal checked={checked} onClose={() => setShowReport(false)} />
      )}
    </>
  );
}
