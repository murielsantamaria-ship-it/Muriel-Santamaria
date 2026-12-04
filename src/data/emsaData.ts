export type CategoryKey = 'manuales' | 'limpieza' | 'videos';

export interface StructuredSection {
  heading: string;
  items?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface MaterialItem {
  id: string;
  title: string;
  desc: string;
  duration?: string;
  equipment?: string[];
  pdfUrl?: string;
  externalUrl?: string;
  imageUrl?: string;
  content: string[];
  structuredSections?: StructuredSection[];
  isCustom?: boolean;
}

export interface CategoryMeta {
  key: CategoryKey;
  title: string;
  shortTitle: string;
  subtitle: string;
  homeSummary: string;
  subsectionTitle?: string;
  iconUrl: string;
  actionLabel: string;
  badgeLabel: string;
}

export const STITCH_ASSETS = {
  emsaLogo:
    'https://lh3.googleusercontent.com/aida/ALJJyrDF3c8hxARO1x19fb0KMRqHIQGkzyzRukxDjRssrEZAKYUCpW5DP8xAvFyz2JhBex59HIwnFTD61I28KA8ApeWK3URMC5WJFoVHnusXPx4rbw_HcCsYWdLG4_wPOVkUUGgCDilL1gC1vsaxAkW1V6qeNrxBYI1vqz5X9DnLe5_KRAJ8nCx8JfPw-ckWblFVnUirsolAFrnc0SglR9nQHiDbFPIg3frMPqkXR6jwCf_jBAfGo3-d_CioXw',
  iconManuales:
    'https://lh3.googleusercontent.com/aida/ALJJyrBFcA1DJZYR6kFXZ5TeEJHkSo17yti3oMKTylsunMu2amaep9As1XB28inIk-E6wKk_xido11fp5REPzQE7oWasJkBwRtbn1Rh7wuB3QijYs5Q3I2wAWwU21xhz3dU78CKcB8EgBICszGsPRX-2rqQuroH8bx7FnVqV2XSwNPux4L0gCXKtElyKKIShqDsYA5I-bDmZKW4u8SK2hY4cfdb-lpXe4CEZU4_hRtabigp33AAc2-rcXQ',
  iconLimpieza:
    'https://lh3.googleusercontent.com/aida/ALJJyrCTK5GDVUtLHKM4qKyAACvPhx426R4STwIlbLAddeWJjWTsYIvR91EPfVIgpg4Q6rfOfbW9VzC4XnhdFyY1W8wNdilcmzlSObDdzbQqWoQ_KW46Sqc29CnD7boGYpbi83vrPjceO-7gRTgiQUl5Hyhrzk_zQdb9hCOSLcK3pk3G8HgsTWaJ80dg3J9KDxQej8O4yuWKJ8Pggkp3gFoB74YbgQEihYOtuGfy4MWIOCLIJMmqVSDShg',
  iconVideos:
    'https://lh3.googleusercontent.com/aida/ALJJyrA93ES71xqM9ATo7uIawyPcfkfuVDgnPAe47Uy3w5K0P29-qjmIUdVKjdO74MIlYlvh7DFYsgKwvwivAsEy0IPldCt0XJ3lLYrUgld7Xn_Vew_gve-jaKLKYFNsSZlsWUjRPdz4aGKJ_V09eeps85idk8__Z4dFiuqtR3AliNRWThUp4FPH7ZQw7NVHVnCN9LOgnEo4m9n6bezeLGfoOlrfWTu2VlZsUm1jP6_UdHv9L6BlNA',
  hriTableImage:
    'https://lh3.googleusercontent.com/aida/ALJJyrBFiPu1vZlardsA1x4h1SXgbPVvLIJSXq5ls_8T6Ted13CR6hp2LzkPSpOGhucLOd6mVNm_76P-JXuO8rangKH6T0pBiFKbyQRA4okf3DLIxuJEG2EWaKeneagxfXgV2ZP6lLoSIR96RiFAzpF0sK28jFdDiSZx-d_BhY3Pp2579G4q6jkW8OhbWL5jNqkRIMCBxqvkL6Bq8HI-P559zFRTk3PI9IY6fpjw71n1M5qUdZk__5z2Ha1fQnc',
};

export const CATEGORIES: Record<CategoryKey, CategoryMeta> = {
  manuales: {
    key: 'manuales',
    title: 'Manuales de usuario',
    shortTitle: 'Manuales',
    subtitle: 'Guías técnicas, operación de equipos y consulta rápida.',
    homeSummary: 'Affiniti, EPIQ, 5500 e InnoSight (4 PDFs)',
    iconUrl: STITCH_ASSETS.iconManuales,
    actionLabel: 'Abrir manual',
    badgeLabel: 'Manual PDF',
  },
  limpieza: {
    key: 'limpieza',
    title: 'Limpieza y desinfección',
    shortTitle: 'Limpieza',
    subtitle: 'Protocolos de higiene, diluciones y áreas críticas.',
    homeSummary: 'Protocolos EPIQ, Affiniti e InnoSight (2 PDFs)',
    iconUrl: STITCH_ASSETS.iconLimpieza,
    actionLabel: 'Ver guía',
    badgeLabel: 'Protocolo',
  },
  videos: {
    key: 'videos',
    title: 'Videos y tutoriales',
    shortTitle: 'Videos',
    subtitle: 'Cápsulas visuales y guías clínicas paso a paso para todo el equipo.',
    homeSummary: 'Guía Elastografía y Grasa Hepática (4 materiales)',
    subsectionTitle: 'GUÍA ELASTOGRAFÍA Y GRASA HEPÁTICA',
    iconUrl: STITCH_ASSETS.iconVideos,
    actionLabel: 'Abrir material',
    badgeLabel: 'Guía y tutoriales',
  },
};

export const DEFAULT_MATERIALS: Record<CategoryKey, MaterialItem[]> = {
  manuales: [
    {
      id: 'm_affiniti',
      title: 'Manual del usuario — Serie Affiniti',
      desc: 'Sistemas de diagnóstico por ultrasonido de la serie Affiniti (Español, 456 páginas).',
      duration: 'PDF · 456 págs.',
      equipment: ['Affiniti'],
      content: [
        'Documento oficial en español para la operación y consulta técnica de sistemas de ultrasonido de la serie Affiniti.',
        'Formato: PDF completo listo para consulta móvil sin iniciar sesión.',
        'Cobertura: Operación general, controles, seguridad y mantenimiento.',
      ],
      structuredSections: [
        {
          heading: 'Contenido técnico principal (Serie Affiniti 30 / 50 / 70)',
          items: [
            'Encendido seguro, configuración de usuario y selección rápida de transductores.',
            'Controles del panel táctil, ajuste de ganancia (TGC/iSCAN) y optimización Doppler.',
            'Flujo de trabajo en estudios abdominales, vasculares, OB/GIN y elastografía hepática.',
            'Exportación DICOM, respaldo de estudios y cuidados preventivos del sistema.',
          ],
        },
        {
          heading: 'Verificación rápida antes de iniciar estudio',
          table: {
            headers: ['Elemento', 'Revisión recomendada'],
            rows: [
              ['Cable y conector', 'Verificar fijación completa sin pines doblados ni humedad'],
              ['Transductor', 'Inspeccionar lente acústica sin fisuras antes de aplicar gel'],
              ['Filtro de aire', 'Comprobar ventilación libre en parte frontal y posterior'],
            ],
          },
        },
      ],
    },
    {
      id: 'm_epiq',
      title: 'Manual del usuario — Serie EPIQ',
      desc: 'Sistemas de diagnóstico por ultrasonido de la serie EPIQ (Español, 474 páginas).',
      duration: 'PDF · 474 págs.',
      equipment: ['EPIQ'],
      content: [
        'Documento oficial en español para sistemas de diagnóstico por ultrasonido de la serie EPIQ.',
        'Formato: PDF completo listo para consulta móvil sin iniciar sesión.',
        'Cobertura: Configuración del sistema, adquisición de imágenes y cuidados.',
      ],
      structuredSections: [
        {
          heading: 'Capacidades clave (EPIQ 5 / EPIQ 7 / EPIQ Elite)',
          items: [
            'Arquitectura nSIGHT para resolución uniforme en campo cercano y profundo.',
            'Uso de transductores PureWave y herramientas avanzadas de cuantificación (ElastQ, Atenuación).',
            'Personalización de preajustes clínicos (TSP) y flujos SmartExam.',
            'Seguridad eléctrica, límites térmicos/mecánicos (TI/MI) y mantenimiento.',
          ],
        },
      ],
    },
    {
      id: 'm_5500',
      title: 'Manual de usuario — Serie 5000 Compact (5500)',
      desc: 'Sistemas de ultrasonido de la serie 5000 Compact (Español, 432 páginas).',
      duration: 'PDF · 432 págs.',
      equipment: ['5500'],
      content: [
        'Manual del usuario en español para los sistemas de ultrasonido de la serie 5000 Compact (modelo 5500).',
        'Formato: PDF completo listo para consulta móvil sin iniciar sesión.',
        'Cobertura: Puesta en marcha, uso clínico, limpieza y solución de problemas.',
      ],
      structuredSections: [
        {
          heading: 'Operación portátil y clínica (Serie 5000 Compact)',
          items: [
            'Uso en modo batería, tiempos de carga y transporte seguro en carro móvil.',
            'Conexión y cambio en caliente de transductores compatibles.',
            'Modos de imagen: 2D, Color, Doppler pulsado/continuo y mediciones básicas.',
            'Diagnóstico de alertas frecuentes y reinicio seguro ante bloqueos.',
          ],
        },
      ],
    },
    {
      id: 'm_innosight',
      title: 'Manual de usuario — InnoSight (págs. 47–91)',
      desc: 'Uso del sistema InnoSight: encendido/apagado, inicio de sesión y gestión de usuarios (45 páginas).',
      duration: 'PDF · 45 págs.',
      equipment: ['InnoSight'],
      content: [
        'Sección 5 del manual del sistema de ultrasonido diagnóstico InnoSight (páginas 47 a 91).',
        'Incluye: Encendido y apagado del sistema, acceso con usuario o invitado y gestión de cuentas.',
        'Formato: PDF listo para abrir directamente desde el celular.',
      ],
      structuredSections: [
        {
          heading: 'Sección 5: Encendido, acceso y cuentas',
          items: [
            'Encendido normal vs. modo de reposo rápido para traslados intrahospitalarios.',
            'Inicio de sesión con cuenta clínica asignada o acceso rápido como invitado.',
            'Creación, cambio de contraseña y cierre de sesión para protección de datos de paciente.',
            'Indicadores LED de batería y estado de carga del adaptador de corriente.',
          ],
        },
      ],
    },
  ],
  limpieza: [
    {
      id: 'l_epiq_affiniti',
      title: 'Limpieza y desinfección — EPIQ y Affiniti',
      desc: 'Cuidado de pantallas, panel de control, superficies externas y transductores Philips (2 páginas).',
      duration: 'PDF · 2 págs.',
      equipment: ['EPIQ', 'Affiniti'],
      content: [
        '1. Pantallas y panel de control: Apaga y desconecta el equipo. Usa paño de microfibra limpio y bastoncillo sin fibras para espacios estrechos.',
        '2. Superficies externas: Desinfecta por frotación con producto compatible; evita acetona, MEK o solventes fuertes.',
        '3. Transductor, cable y conector: Retira el gel con microfibra húmeda y limpia antes de desinfectar con agentes autorizados (Cidex OPA, Oxivir, Sani-Cloth, QUAT).',
      ],
      structuredSections: [
        {
          heading: 'Protocolo rápido por zona del equipo',
          table: {
            headers: ['Zona', 'Acción permitida', 'Evitar siempre'],
            rows: [
              ['Pantallas táctiles', 'Paño de microfibra suave humedecido ligeramente', 'Rociar líquido directo o usar alcohol abrasivo'],
              ['Panel y trackball', 'Limpieza superficial e hisopo sin pelusa en ranuras', 'Inundar teclas o introducir líquidos'],
              ['Transductores', 'Retirar gel y aplicar desinfectante aprobado (Cidex OPA, Oxivir, Sani-Cloth)', 'Sumergir conectores o usar acetona/MEK'],
            ],
          },
        },
      ],
    },
    {
      id: 'l_innosight',
      title: 'Limpieza y desinfección — Sistema InnoSight',
      desc: 'Limpieza de pantalla, carro, adaptador de corriente y transductores externos (2 páginas).',
      duration: 'PDF · 2 págs.',
      equipment: ['InnoSight'],
      content: [
        '1. Pantalla y superficie del equipo: Apaga y desconecta antes de limpiar. Usa microfibra en una sola dirección y evita productos con lejía.',
        '2. Ranuras y adaptador de corriente: Retira partículas con hisopo sin introducirlas al equipo y evita que entren líquidos en las conexiones.',
        '3. Transductor, cable y conector: Retira el gel con toques suaves en la lente acústica, desinfecta con limpiador autorizado y seca sin pelusa.',
      ],
      structuredSections: [
        {
          heading: 'Puntos críticos de cuidado InnoSight',
          items: [
            'Desconectar siempre de la toma eléctrica y retirar cables antes de higienizar.',
            'Limpiar la pantalla con movimientos suaves en una sola dirección sin presionar el panel.',
            'Dejar cumplir el tiempo de contacto húmedo indicado por el fabricante del desinfectante en los transductores.',
            'Secar completamente antes de volver a acoplar el transductor o encender el sistema.',
          ],
        },
      ],
    },
  ],
  videos: [
    {
      id: 'v_elasto_pasos',
      title: 'Elastografía y grasa hepática: Paso a paso',
      desc: 'Guía rápida para Philips Affiniti 50/70 y EPIQ Elite: 5 medidas confiables de atenuación y rigidez hepática (2 páginas).',
      duration: 'PDF · 2 págs.',
      equipment: ['Affiniti', 'EPIQ'],
      content: [
        'Resumen operativo (Philips Affiniti 50 / Affiniti 70 / EPIQ Elite):',
        'Grasa hepática: Obtener 5 medidas confiables de atenuación (Aten.) con mapa de confianza y un IQR/MED < 15%.',
        'Elastografía hepática: Obtener 5 medidas confiables de rigidez hepática (ElastQ) con mapa de confianza y un EQUI IQR/MED < 30%.',
      ],
      structuredSections: [
        {
          heading: 'Parámetros de calidad obligatorios',
          table: {
            headers: ['Medición', 'Muestras mínimas', 'Criterio de confiabilidad'],
            rows: [
              ['Atenuación hepática (Grasa)', '5 medidas válidas', 'Mapa de confianza verde · IQR/MED < 15%'],
              ['Elastografía hepática (ElastQ)', '5 medidas válidas', 'Mapa de confianza uniforme · EQUI IQR/MED < 30%'],
            ],
          },
        },
        {
          heading: 'Recomendaciones técnicas durante la adquisición',
          items: [
            'Paciente en ayuno mínimo de 4 horas, en decúbito supino o ligeramente lateral izquierdo con brazo derecho elevado.',
            'Abordaje intercostal derecho evitando grandes vasos, vías biliares y sombra costal.',
            'Solicitar apnea neutra breve (sin inspiración profunda ni Valsalva) al capturar cada cuadro.',
            'Colocar la caja de medición entre 1.5 y 2.0 cm por debajo de la cápsula hepática.',
          ],
        },
      ],
    },
    {
      id: 'v_taller_elasto',
      title: 'Taller de elastografía y cuantificación de grasa hepática',
      desc: 'Presentación completa de capacitación: Más allá de una imagen 2D en ultrasonido hepático (45 páginas).',
      duration: 'PDF · 45 págs.',
      equipment: ['Affiniti', 'EPIQ'],
      content: [
        'Material completo del taller de capacitación EMSA:',
        'Causas principales y progresión de la enfermedad hepática crónica (fibrosis, cirrosis, CHC).',
        'Fundamentos clínicos y aplicación práctica de elastografía y cuantificación de grasa hepática.',
      ],
      structuredSections: [
        {
          heading: 'Módulos cubiertos en el taller',
          items: [
            '01. Historia natural de la esteatosis hepática metabólica (MASLD) y progresión a fibrosis.',
            '02. Principios físicos de la elastografía por onda de corte (SWE / ElastQ) y coeficiente de atenuación (AC).',
            '03. Correlación multiparamétrica: B-Mode + HRI + Atenuación + Rigidez en kPa.',
            '04. Casos clínicos prácticos y errores frecuentes de interpretación.',
          ],
        },
      ],
    },
    {
      id: 'v_valores_ref',
      title: 'Valores de referencia: Elastografía y grasa hepática (V2)',
      desc: 'Regla de cuatro ARFI-SWE (5–9–13–17–21 kPa) y rendimiento diagnóstico del coeficiente de atenuación S1–S3 (2 páginas).',
      duration: 'PDF · 2 págs.',
      equipment: ['Affiniti', 'EPIQ'],
      content: [
        'ARFI-SWE (Regla de cuatro): ≤ 5 kPa normal; < 9 kPa descarta cACLD; 9–13 kPa sugestivo; > 13 kPa confirma cACLD; > 17–21 kPa hipertensión portal.',
        'Coeficiente de atenuación (AC): ≥ S1 (0.63), ≥ S2 (0.71), = S3 (0.75 dB/cm/MHz).',
      ],
      structuredSections: [
        {
          heading: 'Regla de cuatro para elastografía hepática (ARFI-SWE)',
          table: {
            headers: ['Rigidez (kPa)', 'Interpretación clínica'],
            rows: [
              ['≤ 5 kPa', 'Normal (alta probabilidad de ausencia de fibrosis)'],
              ['< 9 kPa', 'Descarta enfermedad hepática crónica avanzada compensada (cACLD)'],
              ['9 – 13 kPa', 'Sugestivo de cACLD (requiere confirmación adicional)'],
              ['> 13 kPa', 'Confirma cACLD altamente probable'],
              ['> 17 – 21 kPa', 'Sugestivo de hipertensión portal clínicamente significativa'],
            ],
          },
        },
        {
          heading: 'Puntos de corte de Coeficiente de Atenuación (AC)',
          table: {
            headers: ['Grado de esteatosis', 'Punto de corte (dB/cm/MHz)'],
            rows: [
              ['S1 (Leve)', '≥ 0.63 dB/cm/MHz'],
              ['S2 (Moderada)', '≥ 0.71 dB/cm/MHz'],
              ['S3 (Severa)', '≥ 0.75 dB/cm/MHz'],
            ],
          },
        },
      ],
    },
    {
      id: 'v_valores_ihr',
      title: 'Valores de referencia y medidas del HRI',
      desc: 'Tabla visual rápida para interpretación del índice hepatorrenal (Normal, Esteatosis leve y Significativa).',
      duration: 'Imagen · Tabla HRI',
      equipment: ['Affiniti', 'EPIQ', '5500'],
      imageUrl: STITCH_ASSETS.hriTableImage,
      content: [
        '0.8 – 1.2: Normal (sin esteatosis; ecogenicidad hepática similar a la corteza renal).',
        '> 1.3 – 1.5: Sospecha de esteatosis leve (hígado más brillante o hiperecogénico que el riñón).',
        '> 2.0: Esteatosis significativa (infiltración grasa marcada).',
      ],
      structuredSections: [
        {
          heading: 'Tabla de interpretación del Índice Hepatorrenal (HRI)',
          table: {
            headers: ['Valor HRI', 'Clasificación', 'Hallazgo ecográfico'],
            rows: [
              ['0.8 – 1.2', 'Normal', 'Ecogenicidad hepática similar a la corteza renal derecha'],
              ['> 1.3 – 1.5', 'Esteatosis leve', 'Parénquima hepático discretamente más brillante que el riñón'],
              ['> 2.0', 'Esteatosis significativa', 'Marcada hiperecogenicidad hepática e infiltración grasa'],
            ],
          },
        },
      ],
    },
  ],
};
