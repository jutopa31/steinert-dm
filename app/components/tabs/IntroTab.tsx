import { SYSTEM_ITEMS } from '../../data/clinicalData';

const PHENOTYPE_ROWS = [
  { fenotipo: 'Congénita', debut: 'Nacimiento', repeticiones: 'CTG >1000', rasgo: 'Hipotonía, fallo respiratorio' },
  { fenotipo: 'Infantil', debut: '<10 años', repeticiones: 'CTG >500', rasgo: 'Cognitivo/conductual primero' },
  { fenotipo: 'Clásica', debut: '2da–4ta década', repeticiones: 'CTG 50–1000', rasgo: 'Debilidad distal, miotonía, arritmias' },
  { fenotipo: 'Leve', debut: '>40 años', repeticiones: 'CTG 50–150', rasgo: 'Cataratas, miotonía mínima' },
  { fenotipo: 'DM2', debut: '2da–7ma década', repeticiones: 'CCTG 75–11.000', rasgo: 'Debilidad proximal, dolor, sin forma congénita' },
];

const CAUSE_BARS = [
  { label: 'Fallo respiratorio neuromuscular', pct: 40, color: '#ef4444' },
  { label: 'Muerte súbita / Enfermedad cardiovascular', pct: 33, color: '#f5a523' },
  { label: 'Neoplasias', pct: 8, color: '#6366f1' },
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="text-xs font-mono text-teal uppercase mb-3"
      style={{ letterSpacing: '0.12em' }}
    >
      {children}
    </div>
  );
}

function Card({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-xl border border-rim p-5 ${className}`}
      style={{ background: '#101e30' }}
    >
      {children}
    </div>
  );
}

function CardTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2
      className="text-lg text-slate font-bold mb-3 border-b border-rim pb-2"
      style={{ fontFamily: 'var(--font-display)', letterSpacing: '0.04em' }}
    >
      {children}
    </h2>
  );
}

export default function IntroTab() {
  return (
    <div className="space-y-4">
      {/* Row 1: Cards 1 + 2 */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {/* Card 1 — ¿Qué es? */}
        <Card className="md:col-span-2">
          <CardTitle>¿Qué es?</CardTitle>
          <div className="space-y-2 text-sm text-slate leading-relaxed">
            <p>
              Enfermedad neuromuscular{' '}
              <span className="text-teal font-medium">autosómica dominante multisistémica</span>.
              Dos formas principales: <span className="font-medium">DM1 (Steinert)</span> y DM2.
            </p>
            <p className="text-muted">
              La más frecuente entre adultos de ascendencia europea.
            </p>
            <div className="mt-3 p-3 rounded-lg border border-amber/20" style={{ background: 'rgba(245,165,35,0.06)' }}>
              <span className="text-xs font-mono text-amber uppercase" style={{ letterSpacing: '0.1em' }}>
                Importante
              </span>
              <p className="text-xs text-slate mt-1">
                No hay tratamiento modificador de enfermedad — el manejo es{' '}
                <span className="text-amber">sintomático</span> y orientado a prevención de complicaciones.
              </p>
            </div>
          </div>
        </Card>

        {/* Card 2 — Fisiopatología */}
        <Card className="md:col-span-3">
          <CardTitle>Fisiopatología</CardTitle>
          <div className="flex flex-col gap-1.5">
            <div className="flow-node primary">Expansión CTG (DM1) / CCTG (DM2)</div>
            <div className="flow-arrow">↓</div>
            <div className="flow-node">RNA mutante nuclear</div>
            <div className="flow-arrow">↓</div>
            <div className="flow-node">Secuestro de MBNL1 + hiperactivación CELF</div>
            <div className="flow-arrow">↓</div>
            <div className="flow-node">Splicing alternativo aberrante</div>
            <div className="flow-arrow">↓</div>
            <div className="flow-outcomes">
              {[
                { gene: 'CLCN1', effect: 'Miotonía' },
                { gene: 'BIN1', effect: 'Debilidad muscular' },
                { gene: 'INSR', effect: 'Insulinorresistencia' },
                { gene: 'TnT / NKX2-5', effect: 'Arritmias' },
                { gene: 'MAPT', effect: 'Disfunción cognitiva' },
              ].map(({ gene, effect }) => (
                <div key={gene} className="flow-outcome">
                  <span className="flow-gene">{gene}</span>
                  <span className="text-ghost text-xs">→</span>
                  <span>{effect}</span>
                </div>
              ))}
            </div>
          </div>
          <p className="text-xs text-muted mt-3 italic leading-relaxed">
            El splicing aberrante afecta cualquier tejido que exprese los genes involucrados.
            Esto explica el carácter multisistémico y la variabilidad clínica entre pacientes.
          </p>
        </Card>
      </div>

      {/* Card 3 — Clasificación */}
      <Card>
        <CardTitle>Clasificación Fenotípica</CardTitle>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-rim">
                {['Fenotipo', 'Debut', 'Repeticiones', 'Rasgo dominante'].map(h => (
                  <th
                    key={h}
                    className="pb-2 text-left text-xs font-mono text-muted uppercase pr-4"
                    style={{ letterSpacing: '0.08em' }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PHENOTYPE_ROWS.map((row, i) => (
                <tr
                  key={row.fenotipo}
                  className={`border-b border-rim/30 pheno-row-${i}`}
                >
                  <td className="py-2 pr-4 font-medium text-slate">{row.fenotipo}</td>
                  <td className="py-2 pr-4 text-muted font-mono text-xs">{row.debut}</td>
                  <td className="py-2 pr-4">
                    <span className="font-mono text-xs text-teal bg-teal-dim px-2 py-0.5 rounded">
                      {row.repeticiones}
                    </span>
                  </td>
                  <td className="py-2 text-slate text-xs">{row.rasgo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Row 2: Cards 4 + 5 */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {/* Card 4 — Afectación sistémica */}
        <Card className="md:col-span-3">
          <CardTitle>Afectación Sistémica</CardTitle>
          <div
            className="overflow-y-auto pr-1 space-y-0"
            style={{ maxHeight: '380px' }}
          >
            {SYSTEM_ITEMS.map((item, i) => (
              <div
                key={item.system}
                className={`py-3 ${i < SYSTEM_ITEMS.length - 1 ? 'border-b border-rim/40' : ''}`}
              >
                <div className="flex items-start gap-3">
                  <span className="text-xl mt-0.5 flex-shrink-0">{item.icon}</span>
                  <div className="flex-1 min-w-0">
                    <div
                      className="text-sm font-semibold text-slate mb-1"
                      style={{ fontFamily: 'var(--font-display)', letterSpacing: '0.02em', fontSize: '15px' }}
                    >
                      {item.system}
                    </div>
                    <p className="text-xs text-muted leading-relaxed mb-1.5">{item.mechanism}</p>
                    <p
                      className="text-xs text-teal leading-relaxed px-2.5 py-1.5 rounded border border-teal/15"
                      style={{ background: 'rgba(0,204,180,0.05)' }}
                    >
                      {item.finding}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Card 5 — Causas de muerte */}
        <Card className="md:col-span-2 flex flex-col">
          <CardTitle>Causas de Muerte</CardTitle>
          <div className="flex-1 space-y-5">
            {CAUSE_BARS.map((cause, i) => (
              <div key={cause.label}>
                <div className="flex justify-between items-baseline mb-1.5">
                  <span className="text-xs text-slate leading-tight pr-2">{cause.label}</span>
                  <span
                    className="text-lg font-bold shrink-0"
                    style={{ fontFamily: 'var(--font-display)', color: cause.color }}
                  >
                    {cause.pct}%
                  </span>
                </div>
                <div className="h-2 rounded-full overflow-hidden" style={{ background: '#172840' }}>
                  <div
                    className="cause-bar h-full rounded-full"
                    style={{
                      '--w': `${cause.pct}%`,
                      '--delay': `${i * 200}ms`,
                      background: cause.color,
                      boxShadow: `0 0 8px ${cause.color}60`,
                    } as React.CSSProperties}
                  />
                </div>
              </div>
            ))}
          </div>
          <div
            className="mt-6 p-3 rounded-lg border border-teal/15 text-xs text-muted italic leading-relaxed"
            style={{ background: 'rgba(0,204,180,0.04)' }}
          >
            "La vigilancia cardiológica y respiratoria activa es el eje del manejo."
          </div>
        </Card>
      </div>
    </div>
  );
}
