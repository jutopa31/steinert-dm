'use client';

import { STUDY_GROUPS } from '../../data/clinicalData';

type StudyData = Record<string, { date: string; result: string }>;

interface Props {
  checked: Set<string>;
  onToggle: (id: string) => void;
  studyData: StudyData;
  onStudyUpdate: (id: string, field: 'date' | 'result', value: string) => void;
}

export default function EstudiosTab({ checked, onToggle, studyData, onStudyUpdate }: Props) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 mb-2">
        <div className="h-px flex-1 bg-rim" />
        <span
          className="text-xs font-mono text-teal uppercase px-2"
          style={{ letterSpacing: '0.15em' }}
        >
          3 · Estudios Complementarios
        </span>
        <div className="h-px flex-1 bg-rim" />
      </div>

      {STUDY_GROUPS.map(group => {
        const groupChecked = group.items.filter(i => checked.has(i.id)).length;
        const allDone = groupChecked === group.items.length;

        return (
          <div
            key={group.id}
            className="rounded-xl border overflow-hidden"
            style={{
              borderColor: allDone ? 'rgba(16,185,129,0.3)' : '#172840',
              background: '#101e30',
            }}
          >
            {/* Group header */}
            <div
              className="px-4 py-3 border-b flex items-start justify-between"
              style={{
                borderColor: '#172840',
                background: allDone ? 'rgba(16,185,129,0.05)' : '#0c1828',
              }}
            >
              <div>
                <h3
                  className="text-base font-bold"
                  style={{
                    fontFamily: 'var(--font-display)',
                    letterSpacing: '0.04em',
                    color: allDone ? '#10b981' : '#dde8f5',
                  }}
                >
                  {group.title.toUpperCase()}
                </h3>
                {group.subtitle && (
                  <p className="text-xs text-muted mt-0.5">{group.subtitle}</p>
                )}
              </div>
              <span
                className={`text-xs font-mono px-2 py-0.5 rounded mt-0.5 ${
                  allDone
                    ? 'text-emerald bg-emerald/10'
                    : groupChecked > 0
                    ? 'text-teal bg-teal-dim'
                    : 'text-muted'
                }`}
              >
                {groupChecked}/{group.items.length}
              </span>
            </div>

            {/* Study items */}
            <div className="divide-y divide-rim/30">
              {group.items.map(item => {
                const isChecked = checked.has(item.id);
                const data = studyData[item.id];

                return (
                  <div
                    key={item.id}
                    className={`px-4 py-3 transition-colors ${
                      isChecked ? 'bg-teal-dim/50' : ''
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      {/* Checkbox */}
                      <div
                        className={`check-box mt-0.5 cursor-pointer ${isChecked ? 'is-checked' : ''}`}
                        onClick={() => onToggle(item.id)}
                        role="checkbox"
                        aria-checked={isChecked}
                        tabIndex={0}
                        onKeyDown={e =>
                          (e.key === ' ' || e.key === 'Enter') && onToggle(item.id)
                        }
                      />

                      <div className="flex-1 min-w-0">
                        <div
                          className={`text-sm font-medium leading-snug cursor-pointer ${
                            isChecked ? 'text-muted line-through' : 'text-slate'
                          }`}
                          onClick={() => onToggle(item.id)}
                        >
                          {item.text}
                        </div>
                        <p className="text-xs text-muted mt-0.5 leading-snug">
                          {item.indication}
                        </p>

                        {/* Date + Result fields */}
                        <div className="flex gap-2 mt-2 flex-wrap">
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs text-ghost font-mono">Fecha:</span>
                            <input
                              type="date"
                              className="study-input"
                              style={{ width: '130px' }}
                              value={data?.date ?? ''}
                              onChange={e => onStudyUpdate(item.id, 'date', e.target.value)}
                            />
                          </div>
                          <div className="flex items-center gap-1.5 flex-1 min-w-0">
                            <span className="text-xs text-ghost font-mono shrink-0">Resultado:</span>
                            <input
                              type="text"
                              className="study-input"
                              placeholder="—"
                              value={data?.result ?? ''}
                              onChange={e => onStudyUpdate(item.id, 'result', e.target.value)}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
