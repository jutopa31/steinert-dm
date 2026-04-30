'use client';

import { useState, useCallback, useMemo } from 'react';
import IntroTab from './tabs/IntroTab';
import EvaluacionTab from './tabs/EvaluacionTab';
import EstudiosTab from './tabs/EstudiosTab';
import {
  INTERROGATORIO_SECTIONS,
  EXAMEN_FISICO_ITEMS,
  STUDY_GROUPS,
  ALERTS,
} from '../data/clinicalData';

type Tab = 'intro' | 'evaluacion' | 'estudios';
type StudyData = Record<string, { date: string; result: string }>;

const TOTAL_ITEMS =
  INTERROGATORIO_SECTIONS.reduce((acc, s) => acc + s.items.length, 0) +
  EXAMEN_FISICO_ITEMS.length +
  STUDY_GROUPS.reduce((acc, g) => acc + g.items.length, 0);

const TABS: { id: Tab; label: string }[] = [
  { id: 'intro', label: 'Introducción' },
  { id: 'evaluacion', label: 'Evaluación' },
  { id: 'estudios', label: 'Estudios' },
];

export default function SteinertApp() {
  const [activeTab, setActiveTab] = useState<Tab>('intro');
  const [checked, setChecked] = useState<Set<string>>(() => new Set());
  const [studyData, setStudyData] = useState<StudyData>({});
  const [dismissedAlerts, setDismissedAlerts] = useState<Set<number>>(() => new Set());
  const [alertsOpen, setAlertsOpen] = useState(false);

  const toggle = useCallback((id: string) => {
    setChecked(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }, []);

  const updateStudy = useCallback((id: string, field: 'date' | 'result', value: string) => {
    setStudyData(prev => ({
      ...prev,
      [id]: {
        date: prev[id]?.date ?? '',
        result: prev[id]?.result ?? '',
        [field]: value,
      },
    }));
  }, []);

  const dismissAlert = useCallback((id: number) => {
    setDismissedAlerts(prev => new Set(prev).add(id));
  }, []);

  const resetAll = useCallback(() => {
    setChecked(new Set());
    setStudyData({});
  }, []);

  const progress = useMemo(
    () => Math.round((checked.size / TOTAL_ITEMS) * 100),
    [checked.size]
  );

  const activeAlerts = useMemo(
    () => ALERTS.filter(a => !dismissedAlerts.has(a.id)),
    [dismissedAlerts]
  );

  return (
    <div className="min-h-screen bg-ink">
      {/* Header */}
      <header
        className="sticky top-0 z-40 border-b border-rim"
        style={{ background: 'rgba(7,12,22,0.95)', backdropFilter: 'blur(12px)' }}
      >
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          {/* Title row */}
          <div className="flex items-start justify-between py-3 border-b border-rim/50">
            <div>
              <div className="flex items-center gap-3">
                <span
                  className="text-xs font-mono tracking-widest text-teal uppercase"
                  style={{ letterSpacing: '0.15em' }}
                >
                  DM1 · Steinert
                </span>
                <span className="text-ghost text-xs">—</span>
                <span className="text-xs text-muted font-mono">Neurología Clínica</span>
              </div>
              <h1
                className="text-2xl md:text-3xl text-slate font-bold leading-tight mt-0.5"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                DISTROFIA MIOTÓNICA
              </h1>
            </div>
            <div className="text-right hidden sm:block">
              <div className="text-xs text-muted font-mono">CONSULTA</div>
              <div className="text-sm text-teal font-mono font-medium">2026-04-30</div>
              <button
                onClick={resetAll}
                className="mt-1 text-xs text-ghost hover:text-muted transition-colors font-mono underline underline-offset-2"
              >
                reiniciar
              </button>
            </div>
          </div>

          {/* Tab nav */}
          <div className="relative flex gap-0">
            {TABS.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative px-5 py-3 text-sm font-medium transition-colors ${
                  activeTab === tab.id ? 'text-slate' : 'text-muted hover:text-slate'
                }`}
                style={{ fontFamily: 'var(--font-display)', letterSpacing: '0.05em' }}
              >
                {tab.label.toUpperCase()}
                {activeTab === tab.id && (
                  <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-teal rounded-t"
                    style={{ boxShadow: '0 0 8px rgba(0,204,180,0.6)' }} />
                )}
              </button>
            ))}

            {/* Progress pill */}
            {checked.size > 0 && (
              <div className="ml-auto flex items-center gap-2 pr-1">
                <span className="text-xs font-mono text-teal">
                  {checked.size}/{TOTAL_ITEMS}
                </span>
                <div className="w-24 h-1.5 bg-rim rounded-full overflow-hidden">
                  <div
                    className="h-full bg-teal rounded-full transition-all duration-500 relative overflow-hidden"
                    style={{ width: `${progress}%` }}
                  >
                    <span
                      className="progress-shine absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                    />
                  </div>
                </div>
                {progress === 100 && (
                  <span className="text-xs font-mono text-emerald">✓</span>
                )}
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-6xl mx-auto px-4 md:px-6 py-6">
        {activeTab === 'intro' && <IntroTab />}
        {activeTab === 'evaluacion' && (
          <EvaluacionTab checked={checked} onToggle={toggle} />
        )}
        {activeTab === 'estudios' && (
          <EstudiosTab
            checked={checked}
            onToggle={toggle}
            studyData={studyData}
            onStudyUpdate={updateStudy}
          />
        )}
      </main>

      {/* Alert panel — collapsible strip */}
      {activeAlerts.length > 0 && (
        <div className="alert-panel">
          {/* Expanded alerts list */}
          {alertsOpen && (
            <div className="max-w-6xl mx-auto px-4 md:px-6 pt-3 pb-2 space-y-1.5">
              {activeAlerts.map(alert => (
                <div
                  key={alert.id}
                  className="flex items-start justify-between gap-3 text-xs text-slate px-3 py-2 rounded-lg border border-amber/20"
                  style={{ background: 'rgba(245,165,35,0.07)' }}
                >
                  <span className="leading-snug">{alert.text}</span>
                  <button
                    onClick={() => dismissAlert(alert.id)}
                    className="text-ghost hover:text-slate transition-colors text-base leading-none shrink-0 mt-0.5"
                    aria-label="Cerrar alerta"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Toggle bar — always visible */}
          <div className="border-t border-rim/60">
            <button
              onClick={() => setAlertsOpen(o => !o)}
              className="w-full flex items-center gap-2.5 px-4 md:px-8 py-2.5 hover:bg-amber/5 transition-colors"
            >
              <span className="text-amber text-sm leading-none">⚠</span>
              <span
                className="text-xs font-mono text-amber uppercase"
                style={{ letterSpacing: '0.1em' }}
              >
                {activeAlerts.length} {activeAlerts.length === 1 ? 'alerta clínica' : 'alertas clínicas'}
              </span>
              <span className="ml-auto text-ghost text-xs transition-transform"
                style={{ transform: alertsOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                ▲
              </span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
