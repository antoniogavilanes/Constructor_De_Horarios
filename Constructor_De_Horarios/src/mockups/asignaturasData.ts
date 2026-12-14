// Datos de ejemplo compartidos por todas las pantallas del mockup.
import { profesores, nombreCorto } from './profesoresData'

export interface Asignatura {
  codigo: string
  nombre: string
  creditos: number
  año: number
  semestre: number
  grados: string[]
  profesor: string   // '' = sin asignar (se asigna en Gestionar Asignaciones)
  alumnos: number    // total de matriculados, sumando todos los grados que la comparten
}

export const gradosList = [
  { codigo: 'GII',   nombre: 'Grado en Ingeniería Informática' },
  { codigo: 'CAFYD', nombre: 'Grado en Ciencias de la Actividad Física y del Deporte' },
  { codigo: 'GPSI',  nombre: 'Grado en Psicología' },
  { codigo: 'GCTA',  nombre: 'Grado en Ciencia y Tecnología de los Alimentos' },
  { codigo: 'GADE',  nombre: 'Grado en Administración y Dirección de Empresas' },
]

export const gradoColors: Record<string, string> = {
  GII: '#1A7CC1', CAFYD: '#16a085', GPSI: '#8e44ad', GCTA: '#e67e22', GADE: '#c0392b',
}

export const profesoresList = profesores.map(nombreCorto)

type Fila = [codigo: string, nombre: string, creditos: number, año: number, semestre: number, grados: string[], profesor: string, alumnos: number]

const filas: Fila[] = [
  // ── Compartidas entre grados ──
  ['MAT101', 'Cálculo I',                         6, 1, 1, ['GII', 'GCTA'],         'Juan García',      70 ],
  ['ECO101', 'Economía',                          6, 1, 1, ['CAFYD', 'GADE'],       'María López',      78 ],
  ['NUT101', 'Nutrición Deportiva',               4, 1, 2, ['CAFYD', 'GCTA'],       'Ana Martínez',     75 ],
  ['EST201', 'Estadística',                       6, 2, 1, ['GII', 'GPSI', 'GADE'], 'María López',      120],
  ['PSI201', 'Psicología del Deporte',            4, 2, 2, ['CAFYD', 'GPSI'],       'Ana Martínez',     60 ],
  ['DEP401', 'Gestión Deportiva',                 6, 4, 1, ['CAFYD', 'GADE'],       'Marta Ruiz',       75 ],
  ['INF403', 'Gestión de Proyectos',              6, 4, 2, ['GII', 'GADE'],         'Marta Ruiz',       70 ],
  ['PSI402', 'Psicología de las Organizaciones',  6, 4, 2, ['GPSI', 'GADE'],        '',                 75 ],

  // ── GII · Ingeniería Informática ──
  ['INF101', 'Fundamentos de Programación',       6, 1, 1, ['GII'], 'Javier Díaz',      55],
  ['INF102', 'Fundamentos de Computadores',       6, 1, 1, ['GII'], 'Elena Navarro',    55],
  ['MAT102', 'Cálculo II',                        6, 1, 2, ['GII'], 'Juan García',      45],
  ['MAT103', 'Álgebra Lineal',                    6, 1, 2, ['GII'], 'Juan García',      50],
  ['INF103', 'Programación Orientada a Objetos',  6, 1, 2, ['GII'], 'Javier Díaz',      50],
  ['INF201', 'Estructuras de Datos',              6, 2, 1, ['GII'], 'Carlos Rodríguez', 45],
  ['INF202', 'Bases de Datos',                    6, 2, 1, ['GII'], 'Elena Navarro',    45],
  ['INF203', 'Sistemas Operativos',               6, 2, 2, ['GII'], 'Elena Navarro',    42],
  ['INF204', 'Redes de Computadores',             6, 2, 2, ['GII'], 'Javier Díaz',      42],
  ['PRG301', 'Programación Avanzada',             6, 3, 1, ['GII'], 'Carlos Rodríguez', 35],
  ['INF301', 'Ingeniería de Requisitos',          6, 3, 1, ['GII'], 'Carlos Rodríguez', 38],
  ['INF302', 'Desarrollo Web',                    6, 3, 2, ['GII'], 'Javier Díaz',      36],
  ['INF303', 'Inteligencia Artificial',           6, 3, 2, ['GII'], '',                 36],
  ['INF401', 'Seguridad Informática',             6, 4, 1, ['GII'], 'Elena Navarro',    30],
  ['INF402', 'Computación en la Nube',            6, 4, 1, ['GII'], 'Carlos Rodríguez', 30],
  ['ING401', 'Ingeniería del Software',           6, 4, 2, ['GII'], 'Carlos Rodríguez', 30],

  // ── CAFYD · Actividad Física y Deporte ──
  ['DEP101', 'Anatomía Humana',                   6, 1, 1, ['CAFYD'], 'Pedro Sánchez',  60],
  ['DEP102', 'Fundamentos de los Deportes',       6, 1, 1, ['CAFYD'], 'Sergio Romero',  60],
  ['DEP103', 'Atletismo',                         6, 1, 2, ['CAFYD'], 'Sergio Romero',  58],
  ['FIS301', 'Fisiología del Ejercicio',          6, 2, 1, ['CAFYD'], 'Ana Martínez',   50],
  ['DEP201', 'Biomecánica del Movimiento',        6, 2, 1, ['CAFYD'], 'Pedro Sánchez',  50],
  ['DEP202', 'Deportes Colectivos',               6, 2, 2, ['CAFYD'], 'Sergio Romero',  50],
  ['DEP301', 'Entrenamiento Deportivo',           6, 3, 1, ['CAFYD'], 'Pedro Sánchez',  45],
  ['DEP302', 'Natación',                          6, 3, 1, ['CAFYD'], '',               45],
  ['DEP303', 'Actividad Física y Salud',          6, 3, 2, ['CAFYD'], 'Lucía Gómez',    44],
  ['DEP402', 'Deporte Adaptado',                  6, 4, 2, ['CAFYD'], 'Lucía Gómez',    40],

  // ── GPSI · Psicología ──
  ['PSI101', 'Psicología General',                6, 1, 1, ['GPSI'], 'Ana Martínez',    55],
  ['PSI102', 'Fundamentos de Neurociencia',       6, 1, 1, ['GPSI'], 'Laura Fernández', 55],
  ['PSI103', 'Psicología del Desarrollo',         6, 1, 2, ['GPSI'], 'Lucía Gómez',     55],
  ['PSI104', 'Historia de la Psicología',         6, 1, 2, ['GPSI'], 'Laura Fernández', 55],
  ['PSI202', 'Psicología Social',                 6, 2, 1, ['GPSI'], 'Lucía Gómez',     50],
  ['PSI203', 'Psicometría',                       6, 2, 2, ['GPSI'], 'Laura Fernández', 48],
  ['PSI301', 'Psicología Clínica',                6, 3, 1, ['GPSI'], '',                40],
  ['PSI302', 'Psicopatología',                    6, 3, 1, ['GPSI'], 'Laura Fernández', 45],
  ['PSI303', 'Terapia Cognitivo-Conductual',      6, 3, 2, ['GPSI'], 'Lucía Gómez',     42],
  ['PSI401', 'Neuropsicología',                   6, 4, 1, ['GPSI'], 'Laura Fernández', 40],

  // ── GCTA · Ciencia y Tecnología de los Alimentos ──
  ['ALI101', 'Ciencia de los Alimentos',          6, 1, 1, ['GCTA'], 'Juan García',     30],
  ['QUI101', 'Química General',                   6, 1, 1, ['GCTA'], 'David Castillo',  35],
  ['BIO101', 'Biología Celular',                  6, 1, 2, ['GCTA'], 'David Castillo',  33],
  ['QUI201', 'Bioquímica',                        6, 2, 1, ['GCTA'], 'David Castillo',  30],
  ['MIC201', 'Microbiología Alimentaria',         6, 2, 2, ['GCTA'], 'Juan García',     25],
  ['ALI201', 'Análisis de Alimentos',             6, 2, 2, ['GCTA'], 'David Castillo',  28],
  ['ALI301', 'Tecnología Alimentaria',            6, 3, 1, ['GCTA'], 'David Castillo',  26],
  ['ALI302', 'Seguridad Alimentaria',             6, 3, 2, ['GCTA'], '',                26],
  ['ALI401', 'Desarrollo de Nuevos Productos',    6, 4, 1, ['GCTA'], 'David Castillo',  22],
  ['ALI402', 'Gastronomía y Ciencia Culinaria',   6, 4, 2, ['GCTA'], 'David Castillo',  22],

  // ── GADE · Administración y Dirección de Empresas ──
  ['ADE101', 'Introducción a la Empresa',         6, 1, 1, ['GADE'], 'Marta Ruiz',      60],
  ['ADE102', 'Contabilidad Financiera',           6, 1, 2, ['GADE'], 'María López',     58],
  ['ECO102', 'Microeconomía',                     6, 1, 2, ['GADE'], 'María López',     58],
  ['MKT201', 'Marketing',                         6, 2, 1, ['GADE'], '',                50],
  ['ADE201', 'Derecho Mercantil',                 6, 2, 1, ['GADE'], 'Marta Ruiz',      52],
  ['ADE202', 'Matemáticas Financieras',           6, 2, 2, ['GADE'], 'Juan García',     50],
  ['ADE301', 'Dirección Financiera',              6, 3, 1, ['GADE'], 'María López',     48],
  ['GES301', 'Gestión Empresarial',               6, 3, 2, ['GADE'], 'María López',     45],
  ['ADE302', 'Recursos Humanos',                  6, 3, 2, ['GADE'], 'Marta Ruiz',      46],
  ['ADE401', 'Dirección Estratégica',             6, 4, 1, ['GADE'], 'Marta Ruiz',      42],
  ['ADE402', 'Comercio Internacional',            6, 4, 2, ['GADE'], 'María López',     40],
]

export const asignaturas: Asignatura[] = filas.map(
  ([codigo, nombre, creditos, año, semestre, grados, profesor, alumnos]) =>
    ({ codigo, nombre, creditos, año, semestre, grados, profesor, alumnos }),
)

export const cursoLabel    = (año: number) => ['1er Año', '2do Año', '3er Año', '4to Año'][año - 1]
export const semestreLabel = (sem: number) => `${sem}º Semestre`
