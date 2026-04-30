'use client';

import { useState, useCallback } from 'react';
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
        className="w-full flex items-center justify-between px-4 py-3 text-left group"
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

export default function EvaluacionTab({ checked, onToggle }: Props) {
  const examenChecked = EXAMEN_FISICO_ITEMS.filter(i => checked.has(i.id)).length;

  return (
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
    </div>
  );
}
