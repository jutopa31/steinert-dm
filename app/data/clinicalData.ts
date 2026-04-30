export interface SystemItem {
  icon: string;
  system: string;
  mechanism: string;
  finding: string;
}

export interface CheckItem {
  id: string;
  text: string;
}

export interface InterrogatorioSection {
  id: string;
  number: string;
  title: string;
  items: CheckItem[];
}

export interface StudyItem {
  id: string;
  text: string;
  indication: string;
}

export interface StudyGroup {
  id: string;
  title: string;
  subtitle?: string;
  items: StudyItem[];
}

export const SYSTEM_ITEMS: SystemItem[] = [
  {
    icon: '🦴',
    system: 'Músculo esquelético',
    mechanism: 'Splicing aberrante de CLCN1 → hiperexcitabilidad de membrana. Desorganización de túbulos T por BIN1 → falla en acoplamiento excitación-contracción.',
    finding: 'Miotonía + debilidad progresiva. Distal en DM1, proximal en DM2.',
  },
  {
    icon: '❤️',
    system: 'Corazón',
    mechanism: 'Splicing aberrante de troponina T cardíaca + expresión de NKX2-5 → alteración de la conducción. Fibrosis progresiva del tejido nodal.',
    finding: 'Bloqueos AV, flutter/FA, muerte súbita. Puede ocurrir con ECG basal normal por afectación infrahisiana.',
  },
  {
    icon: '🫁',
    system: 'Músculo respiratorio',
    mechanism: 'Debilidad diafragmática y de músculos accesorios + posible defecto central del drive respiratorio.',
    finding: 'Hipoventilación alveolar, atelectasias, hipersomnia central no corregible solo con CPAP.',
  },
  {
    icon: '👁️',
    system: 'Cristalino',
    mechanism: 'Mecanismo no completamente aclarado, probablemente splicing de proteínas estructurales del cristalino.',
    finding: 'Cataratas subcapsulares posteriores iridiscentes. Pueden ser el único hallazgo en formas leves.',
  },
  {
    icon: '🫃',
    system: 'Músculo liso GI',
    mechanism: 'Afectación del músculo liso (no solo esquelético) → dismotilidad esofágica y gástrica.',
    finding: 'Disfagia, gastroparesia, pseudoobstrucción intestinal. El riesgo de aspiración es la complicación más grave.',
  },
  {
    icon: '🧬',
    system: 'Metabolismo / Páncreas',
    mechanism: 'Splicing aberrante del receptor de insulina → isoforma fetal no funcional → insulinorresistencia tisular.',
    finding: 'Insulinorresistencia, más pronunciada en DM2. No siempre progresa a diabetes franca en DM1.',
  },
  {
    icon: '🧠',
    system: 'Sistema nervioso central',
    mechanism: 'Splicing aberrante de MAPT (tau) + atrofia frontotemporal progresiva.',
    finding: 'Disfunción ejecutiva, déficit visuoespacial, hipersomnia central, alteraciones conductuales. Discapacidad intelectual en formas congénita e infantil.',
  },
  {
    icon: '⚗️',
    system: 'Endócrino',
    mechanism: 'Hipogonadismo primario por mecanismo independiente. Hipotiroidismo frecuente.',
    finding: 'Atrofia testicular, oligospermia, disfunción eréctil en hombres. Hipotiroidismo en ambos sexos.',
  },
];

export const INTERROGATORIO_SECTIONS: InterrogatorioSection[] = [
  {
    id: 'neuromuscular',
    number: '①',
    title: 'Neuromuscular',
    items: [
      { id: 'nm-1', text: '¿Debilidad en manos o pies? ¿Dificultad para abrir frascos, subir escalones, levantarse?' },
      { id: 'nm-2', text: '¿Caídas frecuentes o tropiezos?' },
      { id: 'nm-3', text: '¿Rigidez o dificultad para soltar objetos, especialmente con frío o estrés?' },
      { id: 'nm-4', text: '¿Dolor muscular? ¿Dónde? ¿Relación con el ejercicio?' },
      { id: 'nm-5', text: '¿Ptosis o dificultad para abrir los ojos por la mañana?' },
      { id: 'nm-6', text: '¿Dificultad para hablar (disartria) o voz nasal?' },
      { id: 'nm-7', text: '¿Dificultad para tragar sólidos o líquidos? ¿Atragantamientos?' },
      { id: 'nm-8', text: '¿Progresión lenta y gradual de los síntomas?' },
    ],
  },
  {
    id: 'cardiaco',
    number: '②',
    title: 'Cardíaco',
    items: [
      { id: 'ca-1', text: '¿Palpitaciones, sensación de latido irregular?' },
      { id: 'ca-2', text: '¿Síncopes o presíncopes? ¿En reposo o con ejercicio?' },
      { id: 'ca-3', text: '¿Disnea de esfuerzo o en reposo?' },
      { id: 'ca-4', text: '¿ECG previo realizado? ¿Resultado conocido?' },
      { id: 'ca-5', text: '¿Holter previo? ¿Resultado?' },
      { id: 'ca-6', text: '¿Marcapasos o cardiodesfibrilador implantado?' },
      { id: 'ca-7', text: '¿Familiar con muerte súbita o dispositivo cardíaco?' },
    ],
  },
  {
    id: 'respiratorio',
    number: '③',
    title: 'Respiratorio / Sueño',
    items: [
      { id: 're-1', text: '¿Disnea con esfuerzos habituales u ortopnea?' },
      { id: 're-2', text: '¿Somnolencia diurna excesiva? ¿Interfiere con trabajo o conducción?' },
      { id: 're-3', text: '¿Ronquidos intensos, apneas referidas por acompañante, despertares nocturnos?' },
      { id: 're-4', text: '¿Infecciones respiratorias frecuentes o neumonías previas?' },
      { id: 're-5', text: '¿Usa CPAP o BiPAP? ¿Desde cuándo?' },
    ],
  },
  {
    id: 'ocular',
    number: '④',
    title: 'Ocular',
    items: [
      { id: 'oc-1', text: '¿Diagnóstico de cataratas? ¿Cirugía realizada?' },
      { id: 'oc-2', text: '¿Visión borrosa progresiva?' },
      { id: 'oc-3', text: '¿Última evaluación oftalmológica? ¿Con lámpara de hendidura?' },
    ],
  },
  {
    id: 'gastrointestinal',
    number: '⑤',
    title: 'Gastrointestinal',
    items: [
      { id: 'gi-1', text: '¿Dificultad para tragar o sensación de comida atascada?' },
      { id: 'gi-2', text: '¿Constipación crónica, diarrea o alternancia?' },
      { id: 'gi-3', text: '¿Dolor abdominal cólico recurrente?' },
      { id: 'gi-4', text: '¿Náuseas, saciedad precoz, pesadez gástrica?' },
      { id: 'gi-5', text: '¿Pérdida de peso no intencional?' },
    ],
  },
  {
    id: 'endocrino',
    number: '⑥',
    title: 'Endócrino / Metabólico',
    items: [
      { id: 'en-1', text: '¿Diagnóstico de diabetes o glucemias elevadas en laboratorio?' },
      { id: 'en-2', text: '¿Hipotiroidismo conocido? ¿Está en tratamiento?' },
      { id: 'en-3', text: 'Hombre: ¿disfunción eréctil o infertilidad?' },
      { id: 'en-4', text: 'Mujer: ¿embarazos con polihidramnios, partos prolongados o abortos recurrentes?' },
      { id: 'en-5', text: '¿Deseo reproductivo futuro? (orientar a asesoramiento genético)' },
    ],
  },
  {
    id: 'cognitivo',
    number: '⑦',
    title: 'Cognitivo / Conductual',
    items: [
      { id: 'co-1', text: '¿Dificultades de concentración o memoria referidas por el paciente o familia?' },
      { id: 'co-2', text: '¿Antecedente de problemas de aprendizaje o educación especial en infancia?' },
      { id: 'co-3', text: '¿Apatía, pérdida de iniciativa, retraimiento social?' },
      { id: 'co-4', text: '¿Ansiedad o trastornos del ánimo diagnosticados?' },
      { id: 'co-5', text: '¿La somnolencia diurna afecta actividades cotidianas?' },
    ],
  },
  {
    id: 'familiar',
    number: '⑧',
    title: 'Historia familiar',
    items: [
      { id: 'fa-1', text: '¿Padre o madre afectados? ¿Cuál de los dos?' },
      { id: 'fa-2', text: '¿Síntomas del paciente más precoces o graves que los del progenitor afectado? (anticipación)' },
      { id: 'fa-3', text: '¿Hijos con síntomas? ¿Más severos que el paciente?' },
      { id: 'fa-4', text: '¿Familiar con muerte súbita, marcapasos o cardiodesfibrilador?' },
      { id: 'fa-5', text: '¿Test genético realizado en algún familiar?' },
    ],
  },
];

export const EXAMEN_FISICO_ITEMS: CheckItem[] = [
  { id: 'ex-1', text: 'Facies miopática: cara alargada, ptosis, atrofia temporal y maseteros' },
  { id: 'ex-2', text: 'Miotonía de agarre: pedir que apriete y suelte la mano → retraso en relajación' },
  { id: 'ex-3', text: 'Miotonía de percusión en eminencia tenar → abducción lenta del pulgar' },
  { id: 'ex-4', text: 'Miotonía de percusión en extensor digitorum → extensión lenta del 3er dedo' },
  { id: 'ex-5', text: 'Atrofia de esternocleidomastoideos' },
  { id: 'ex-6', text: 'Debilidad de flexores del cuello (DM1: universal)' },
  { id: 'ex-7', text: 'Debilidad de dorsiflexión de tobillo / pie caído (DM1)' },
  { id: 'ex-8', text: 'Dificultad para levantarse de silla sin apoyar brazos (DM2)' },
  { id: 'ex-9', text: 'Alopecia frontal prematura' },
  { id: 'ex-10', text: 'Auscultación cardíaca: bradiarritmia, extrasístoles' },
];

export const STUDY_GROUPS: StudyGroup[] = [
  {
    id: 'cardiologicos',
    title: '① Cardiológicos',
    subtitle: 'Todos al diagnóstico, independiente de síntomas',
    items: [
      { id: 'st-ecg', text: 'ECG de 12 derivaciones', indication: 'Buscar PR >240ms, QRS >120ms, BAV 2do o 3er grado' },
      { id: 'st-eco', text: 'Ecocardiograma', indication: 'Función sistólica, MVP, dilatación cavidades' },
      { id: 'st-holter', text: 'Holter 24h', indication: 'Arritmias asintomáticas, flutter/FA' },
      { id: 'st-cardio', text: 'Derivación a cardiología', indication: 'Para seguimiento paralelo' },
    ],
  },
  {
    id: 'respiratorios',
    title: '② Respiratorios',
    items: [
      { id: 'st-espiro', text: 'Espirometría (CVF + FEV1)', indication: 'Basal; anual si asintomático, semestral si CVF reducida' },
      { id: 'st-sato', text: 'Saturometría nocturna / polisomnografía', indication: 'Si hipersomnia, ronquidos o apneas referidas' },
      { id: 'st-rx', text: 'Radiografía de tórax', indication: 'Si infecciones respiratorias a repetición' },
    ],
  },
  {
    id: 'oftalmologico',
    title: '③ Oftalmológico',
    items: [
      { id: 'st-lamp', text: 'Evaluación con lámpara de hendidura', indication: 'Cataratas subcapsulares posteriores iridiscentes' },
    ],
  },
  {
    id: 'laboratorio',
    title: '④ Laboratorio',
    items: [
      { id: 'st-gluc', text: 'Glucemia en ayunas + HbA1c', indication: 'Insulinorresistencia / diabetes' },
      { id: 'st-tsh', text: 'TSH + T4 libre', indication: 'Hipotiroidismo frecuente en DM1 y DM2' },
      { id: 'st-cpk', text: 'CPK', indication: 'Elevación leve-moderada esperada; muy alta sugiere otra etiología' },
      { id: 'st-hep', text: 'Función hepática (AST, ALT, FAL, GGT)', indication: 'Elevación frecuente, sin hepatopatía estructural' },
      { id: 'st-test', text: 'Testosterona + FSH', indication: 'En hombres con síntomas de hipogonadismo' },
      { id: 'st-inm', text: 'Inmunoglobulinas (IgG, IgM)', indication: 'Hipogammaglobulinemia frecuente' },
    ],
  },
  {
    id: 'neurofisiologico',
    title: '⑤ Neurofisiológico',
    items: [
      { id: 'st-emg', text: 'EMG con búsqueda de descargas miotónicas', indication: 'Si diagnóstico en duda o test genético negativo; descargas en 20-80 Hz con patrón waxing-waning' },
    ],
  },
  {
    id: 'genetico',
    title: '⑥ Genético',
    items: [
      { id: 'st-ctg', text: 'Test CTG en gen DMPK', indication: 'Gold standard DM1; normal: 5-34 repeticiones; patológico: ≥50' },
      { id: 'st-cctg', text: 'Test CCTG en gen ZNF9/CNBP', indication: 'Solicitar si DM1 negativo y sospecha clínica alta' },
      { id: 'st-ases', text: 'Derivación a asesoramiento genético', indication: 'Si hijos afectados, planificación reproductiva o familiar de primer grado' },
    ],
  },
];

export const ALERTS = [
  { id: 1, text: 'ECG normal no descarta bloqueo infrahisiano' },
  { id: 2, text: 'CTG en sangre subestima 5-10x la expansión real en músculo y corazón' },
  { id: 3, text: 'DM2 no tiene forma congénita ni infantil' },
  { id: 4, text: 'La hipersomnia en DM1 es de origen central — no se corrige solo con CPAP' },
  { id: 5, text: 'Vigilancia cardiológica anual obligatoria aunque el paciente esté asintomático' },
];
