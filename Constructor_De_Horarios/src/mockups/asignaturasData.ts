// Datos de ejemplo compartidos por todas las pantallas del mockup.
import { profesores, nombreCorto } from './profesoresData'

export type Caracter = 'OB' | 'OP'   // Obligatoria / Optativa

// Relación Asignatura–Grado (clase asociación AsignaturaGrado):
// cada grado define cómo incluye la asignatura en su plan de estudios.
export interface PlanGrado {
  grado: string
  caracter: Caracter
  año: number
  semestre: number
  alumnos: number
}

export interface Asignatura {
  codigo: string
  nombre: string
  creditos: number
  profesor: string   // '' = sin asignar (se asigna en Gestionar Asignaciones)
  planes: PlanGrado[]
}

// Oferta: lo que se coloca en el horario. Agrupa los grados que cursan la
// asignatura en el MISMO semestre (comparten sesión aunque sea de distinto curso).
export interface Oferta {
  codigo: string
  nombre: string
  creditos: number
  profesor: string
  semestre: number
  planes: PlanGrado[]
  grados: string[]
  alumnos: number    // suma de los alumnos de todos los grados de la oferta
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

export const caracterLabel: Record<Caracter, string> = { OB: 'Obligatoria', OP: 'Optativa' }

export const profesoresList = profesores.map(nombreCorto)

// [grado, carácter, curso, semestre, alumnos]
type P = [string, Caracter, number, number, number]
type Fila = [codigo: string, nombre: string, creditos: number, profesor: string, planes: P[]]

const filas: Fila[] = [
  // ── Compartidas entre grados ──
  ['MAT101', 'Cálculo I',                        6, 'Tony Stark',  [['GII', 'OB', 1, 1, 40], ['GCTA', 'OB', 1, 1, 30]]],
  ['ECO101', 'Economía',                         6, 'Michael Scott',  [['GADE', 'OB', 1, 1, 60], ['CAFYD', 'OP', 1, 1, 18]]],
  ['NUT101', 'Nutrición Deportiva',              4, 'Lara Croft', [['CAFYD', 'OB', 1, 2, 55], ['GCTA', 'OP', 1, 2, 20]]],
  // Mismo semestre en GII y GPSI (sesión compartida); en GADE es de otro semestre (oferta aparte)
  ['EST201', 'Estadística',                      6, 'Michael Scott',  [['GII', 'OB', 2, 1, 45], ['GPSI', 'OB', 2, 1, 50], ['GADE', 'OB', 1, 2, 55]]],
  // Mismo semestre aunque distinto curso: comparten sesión
  ['PSI201', 'Psicología del Deporte',           4, 'Lara Croft', [['CAFYD', 'OB', 2, 2, 45], ['GPSI', 'OP', 3, 2, 15]]],
  ['DEP401', 'Gestión Deportiva',                6, 'Bruce Wayne',   [['CAFYD', 'OB', 4, 1, 40], ['GADE', 'OP', 4, 1, 20]]],
  ['INF403', 'Gestión de Proyectos',             6, 'Bruce Wayne',   [['GII', 'OB', 4, 2, 30], ['GADE', 'OP', 3, 2, 25]]],
  ['PSI402', 'Psicología de las Organizaciones', 6, '',             [['GPSI', 'OP', 4, 2, 20], ['GADE', 'OB', 3, 1, 45]]],

  // ── GII · Ingeniería Informática ──
  ['INF101', 'Fundamentos de Programación',      6, 'Elliot Alderson',      [['GII', 'OB', 1, 1, 55]]],
  ['INF102', 'Fundamentos de Computadores',      6, 'Lisa Simpson',    [['GII', 'OB', 1, 1, 55]]],
  ['MAT102', 'Cálculo II',                       6, 'Tony Stark',      [['GII', 'OB', 1, 2, 45]]],
  ['MAT103', 'Álgebra Lineal',                   6, 'Tony Stark',      [['GII', 'OB', 1, 2, 50]]],
  ['INF103', 'Programación Orientada a Objetos', 6, 'Elliot Alderson',      [['GII', 'OB', 1, 2, 50]]],
  ['INF201', 'Estructuras de Datos',             6, 'Sheldon Cooper', [['GII', 'OB', 2, 1, 45]]],
  ['INF202', 'Bases de Datos',                   6, 'Lisa Simpson',    [['GII', 'OB', 2, 1, 45]]],
  ['INF203', 'Sistemas Operativos',              6, 'Lisa Simpson',    [['GII', 'OB', 2, 2, 42]]],
  ['INF204', 'Redes de Computadores',            6, 'Elliot Alderson',      [['GII', 'OB', 2, 2, 42]]],
  ['PRG301', 'Programación Avanzada',            6, 'Sheldon Cooper', [['GII', 'OB', 3, 1, 35]]],
  ['INF301', 'Ingeniería de Requisitos',         6, 'Sheldon Cooper', [['GII', 'OB', 3, 1, 38]]],
  ['INF302', 'Desarrollo Web',                   6, 'Elliot Alderson',      [['GII', 'OB', 3, 2, 36]]],
  ['INF303', 'Inteligencia Artificial',          6, '',                 [['GII', 'OP', 3, 2, 20]]],
  ['INF401', 'Seguridad Informática',            6, 'Lisa Simpson',    [['GII', 'OB', 4, 1, 30]]],
  ['INF402', 'Computación en la Nube',           6, 'Sheldon Cooper', [['GII', 'OP', 4, 1, 15]]],
  ['INF404', 'Desarrollo de Videojuegos',        6, 'Elliot Alderson',      [['GII', 'OP', 4, 1, 18]]],
  ['INF405', 'Robótica',                         6, 'Lisa Simpson',    [['GII', 'OP', 4, 1, 12]]],
  ['ING401', 'Ingeniería del Software',          6, 'Sheldon Cooper', [['GII', 'OB', 4, 2, 30]]],

  // ── CAFYD · Actividad Física y Deporte ──
  ['DEP101', 'Anatomía Humana',                  6, 'Pedro Sánchez', [['CAFYD', 'OB', 1, 1, 60]]],
  ['DEP102', 'Fundamentos de los Deportes',      6, 'Oliver Atom', [['CAFYD', 'OB', 1, 1, 60]]],
  ['DEP103', 'Atletismo',                        6, 'Oliver Atom', [['CAFYD', 'OB', 1, 2, 58]]],
  ['FIS301', 'Fisiología del Ejercicio',         6, 'Lara Croft',  [['CAFYD', 'OB', 2, 1, 50]]],
  ['DEP201', 'Biomecánica del Movimiento',       6, 'Pedro Sánchez', [['CAFYD', 'OB', 2, 1, 50]]],
  ['DEP202', 'Deportes Colectivos',              6, 'Oliver Atom', [['CAFYD', 'OB', 2, 2, 50]]],
  ['DEP301', 'Entrenamiento Deportivo',          6, 'Pedro Sánchez', [['CAFYD', 'OB', 3, 1, 45]]],
  ['DEP302', 'Natación',                         6, '',              [['CAFYD', 'OP', 3, 1, 20]]],
  ['DEP303', 'Actividad Física y Salud',         6, 'Chun Li',   [['CAFYD', 'OB', 3, 2, 44]]],
  ['DEP304', 'Pádel',                            3, 'Oliver Atom', [['CAFYD', 'OP', 3, 2, 16]]],
  ['DEP402', 'Deporte Adaptado',                 6, 'Chun Li',   [['CAFYD', 'OP', 4, 2, 22]]],

  // ── GPSI · Psicología ──
  ['PSI101', 'Psicología General',               6, 'Lara Croft',    [['GPSI', 'OB', 1, 1, 55]]],
  ['PSI102', 'Fundamentos de Neurociencia',      6, 'Gregory House', [['GPSI', 'OB', 1, 1, 55]]],
  ['PSI103', 'Psicología del Desarrollo',        6, 'Chun Li',     [['GPSI', 'OB', 1, 2, 55]]],
  ['PSI104', 'Historia de la Psicología',        6, 'Gregory House', [['GPSI', 'OB', 1, 2, 55]]],
  ['PSI202', 'Psicología Social',                6, 'Chun Li',     [['GPSI', 'OB', 2, 1, 50]]],
  ['PSI203', 'Psicometría',                      6, 'Gregory House', [['GPSI', 'OB', 2, 2, 48]]],
  ['PSI301', 'Psicología Clínica',               6, '',                [['GPSI', 'OB', 3, 1, 40]]],
  ['PSI302', 'Psicopatología',                   6, 'Gregory House', [['GPSI', 'OB', 3, 1, 45]]],
  ['PSI303', 'Terapia Cognitivo-Conductual',     6, 'Chun Li',     [['GPSI', 'OB', 3, 2, 42]]],
  ['PSI401', 'Neuropsicología',                  6, 'Gregory House', [['GPSI', 'OP', 4, 1, 20]]],
  ['PSI403', 'Psicología Forense',               6, 'Chun Li',     [['GPSI', 'OP', 4, 1, 18]]],

  // ── GCTA · Ciencia y Tecnología de los Alimentos ──
  ['ALI101', 'Ciencia de los Alimentos',         6, 'Tony Stark',    [['GCTA', 'OB', 1, 1, 30]]],
  ['QUI101', 'Química General',                  6, 'Walter White', [['GCTA', 'OB', 1, 1, 35]]],
  ['BIO101', 'Biología Celular',                 6, 'Walter White', [['GCTA', 'OB', 1, 2, 33]]],
  ['QUI201', 'Bioquímica',                       6, 'Walter White', [['GCTA', 'OB', 2, 1, 30]]],
  ['MIC201', 'Microbiología Alimentaria',        6, 'Tony Stark',    [['GCTA', 'OB', 2, 2, 25]]],
  ['ALI201', 'Análisis de Alimentos',            6, 'Walter White', [['GCTA', 'OB', 2, 2, 28]]],
  ['ALI301', 'Tecnología Alimentaria',           6, 'Walter White', [['GCTA', 'OB', 3, 1, 26]]],
  ['ALI302', 'Seguridad Alimentaria',            6, '',               [['GCTA', 'OB', 3, 2, 26]]],
  ['ALI401', 'Desarrollo de Nuevos Productos',   6, 'Walter White', [['GCTA', 'OB', 4, 1, 22]]],
  ['ALI402', 'Gastronomía y Ciencia Culinaria',  6, 'Walter White', [['GCTA', 'OP', 4, 2, 15]]],
  ['ALI403', 'Enología',                         3, 'Walter White', [['GCTA', 'OP', 4, 2, 12]]],

  // ── GADE · Administración y Dirección de Empresas ──
  ['ADE101', 'Introducción a la Empresa',        6, 'Bruce Wayne',  [['GADE', 'OB', 1, 1, 60]]],
  ['ADE102', 'Contabilidad Financiera',          6, 'Michael Scott', [['GADE', 'OB', 1, 2, 58]]],
  ['ECO102', 'Microeconomía',                    6, 'Michael Scott', [['GADE', 'OB', 1, 2, 58]]],
  ['MKT201', 'Marketing',                        6, '',            [['GADE', 'OB', 2, 1, 50]]],
  ['ADE201', 'Derecho Mercantil',                6, 'Bruce Wayne',  [['GADE', 'OB', 2, 1, 52]]],
  ['ADE202', 'Matemáticas Financieras',          6, 'Tony Stark', [['GADE', 'OB', 2, 2, 50]]],
  ['ADE301', 'Dirección Financiera',             6, 'Michael Scott', [['GADE', 'OB', 3, 1, 48]]],
  ['GES301', 'Gestión Empresarial',              6, 'Michael Scott', [['GADE', 'OB', 3, 2, 45]]],
  ['ADE302', 'Recursos Humanos',                 6, 'Bruce Wayne',  [['GADE', 'OB', 3, 2, 46]]],
  ['ADE401', 'Dirección Estratégica',            6, 'Bruce Wayne',  [['GADE', 'OB', 4, 1, 42]]],
  ['ADE402', 'Comercio Internacional',           6, 'Michael Scott', [['GADE', 'OP', 4, 2, 20]]],
  ['ADE403', 'Emprendimiento',                   6, 'Bruce Wayne',  [['GADE', 'OP', 4, 2, 22]]],
]

// ── Bloque de pruebas: 2 OB + 2 OP por cada semestre de cada grado ──
// Código: prefijo del grado + curso + semestre + nº (p. ej. INF1101). Los profesores
// rotan dentro de los de cada área; la 2ª optativa de 3º S2 queda sin profesor.
const bloquePruebas: Record<string, { prefijo: string; profesores: string[]; semestres: [ob: string[], op: string[]][] }> = {
  GII: {
    prefijo: 'INF', profesores: ['Neo Anderson', 'Ada Wong', 'Light Yagami', 'Sheldon Cooper', 'Elliot Alderson', 'Lisa Simpson'],
    semestres: [
      [['Matemática Discreta', 'Introducción a la Ingeniería Informática'], ['Inglés Técnico', 'Ofimática Avanzada']],
      [['Física para Ingenieros', 'Lógica Computacional'],                  ['Taller de Linux', 'Comunicación Técnica']],
      [['Arquitectura de Computadores', 'Programación Concurrente'],        ['Diseño de Interfaces', 'Fundamentos de Ciberseguridad']],
      [['Análisis y Diseño de Algoritmos', 'Ingeniería del Software I'],    ['Programación de Móviles', 'Gráficos por Computador']],
      [['Sistemas Distribuidos', 'Teoría de la Computación'],               ['Big Data', 'Internet de las Cosas']],
      [['Arquitectura del Software', 'Calidad del Software'],               ['Aprendizaje Automático', 'Realidad Virtual']],
      [['Gestión de Sistemas de Información', 'Auditoría Informática'],     ['DevOps', 'Ciencia de Datos']],
      [['Ética y Legislación Informática', 'Prácticas en Empresa'],         ['Computación Cuántica', 'Blockchain']],
    ],
  },
  CAFYD: {
    prefijo: 'DEP', profesores: ['Rocky Balboa', 'Son Goku', 'Ash Ketchum', 'Pedro Sánchez', 'Oliver Atom'],
    semestres: [
      [['Historia del Deporte', 'Psicología de la Actividad Física'],       ['Senderismo y Orientación', 'Juegos Motores']],
      [['Fisiología Humana', 'Expresión Corporal'],                         ['Gimnasia Artística', 'Deportes de Raqueta']],
      [['Kinesiología', 'Didáctica de la Educación Física'],                ['Baloncesto', 'Voleibol']],
      [['Control Motor', 'Sociología del Deporte'],                         ['Fútbol', 'Balonmano']],
      [['Planificación del Entrenamiento', 'Valoración de la Condición Física'], ['Yoga y Pilates', 'Deportes de Combate']],
      [['Prevención de Lesiones', 'Actividad Física en Poblaciones Especiales'], ['Escalada', 'Deportes Náuticos']],
      [['Readaptación Deportiva', 'Metodología de la Investigación'],       ['Entrenamiento Personal', 'Ciclismo']],
      [['Legislación Deportiva', 'Prácticas Externas'],                     ['Deporte y Turismo', 'Golf']],
    ],
  },
  GPSI: {
    prefijo: 'PSI', profesores: ['Dexter Morgan', 'Hannibal Lecter', 'Charles Xavier', 'Gregory House'],
    semestres: [
      [['Psicología de la Personalidad', 'Antropología'],                   ['Psicología y Cine', 'Habilidades de Comunicación']],
      [['Psicología del Aprendizaje', 'Bases Biológicas de la Conducta'],   ['Psicología del Arte', 'Mindfulness']],
      [['Psicología de la Memoria', 'Métodos de Investigación'],            ['Psicología del Consumidor', 'Psicología Positiva']],
      [['Psicología de la Emoción', 'Evaluación Psicológica'],              ['Psicología del Envejecimiento', 'Psicología Transcultural']],
      [['Psicología de la Educación', 'Intervención Psicológica'],          ['Psicología de la Salud', 'Sexología']],
      [['Psicofarmacología', 'Psicología Comunitaria'],                     ['Psicología Jurídica', 'Adicciones']],
      [['Deontología Profesional', 'Psicoterapias'],                        ['Psicooncología', 'Neuropsicología Infantil']],
      [['Prácticas Externas', 'Trabajo de Campo'],                          ['Coaching', 'Psicología de Emergencias']],
    ],
  },
  GCTA: {
    prefijo: 'ALI', profesores: ['Jesse Pinkman', 'Homer Simpson', 'Sanji Vinsmoke', 'Walter White'],
    semestres: [
      [['Física General', 'Matemáticas Aplicadas'],                         ['Historia de la Alimentación', 'Inglés Científico']],
      [['Química Orgánica', 'Botánica Alimentaria'],                        ['Cultura Gastronómica', 'Técnicas de Laboratorio']],
      [['Nutrición Humana', 'Termodinámica'],                               ['Alimentos Funcionales', 'Cata y Análisis Sensorial']],
      [['Operaciones Básicas', 'Toxicología Alimentaria'],                  ['Productos Lácteos', 'Panificación']],
      [['Ingeniería de Procesos', 'Legislación Alimentaria'],               ['Cárnicos y Derivados', 'Pescados y Mariscos']],
      [['Control de Calidad', 'Conservación de Alimentos'],                 ['Aceites y Grasas', 'Alimentación Sostenible']],
      [['Gestión de la Calidad', 'Envases y Embalajes'],                    ['Biotecnología Alimentaria', 'Marketing Alimentario']],
      [['Prácticas Externas', 'Innovación Alimentaria'],                    ['Cocina Molecular', 'Restauración Colectiva']],
    ],
  },
  GADE: {
    prefijo: 'ADE', profesores: ['Montgomery Burns', 'Daenerys Targaryen', 'Tyrion Lannister', 'Bruce Wayne'],
    semestres: [
      [['Matemáticas Empresariales', 'Historia Económica'],                 ['Inglés para los Negocios', 'Habilidades Directivas']],
      [['Estadística Empresarial', 'Derecho Civil'],                        ['Ofimática para la Gestión', 'Economía Digital']],
      [['Macroeconomía', 'Contabilidad de Costes'],                         ['Comercio Electrónico', 'Negociación']],
      [['Dirección de Operaciones', 'Fiscalidad'],                          ['Liderazgo', 'Responsabilidad Social Corporativa']],
      [['Investigación de Mercados', 'Análisis de Estados Financieros'],    ['Gestión Hotelera', 'Banca y Bolsa']],
      [['Sistemas de Información Empresarial', 'Econometría'],              ['Logística', 'Marketing Digital']],
      [['Auditoría', 'Gestión de la Innovación'],                           ['Finanzas Internacionales', 'Gestión de Startups']],
      [['Prácticas Externas', 'Simulación Empresarial'],                    ['Empresa Familiar', 'Gestión Pública']],
    ],
  },
}

const alumnosOB = [55, 50, 45, 40]   // por curso

for (const [grado, { prefijo, profesores: pool, semestres }] of Object.entries(bloquePruebas)) {
  let turno = 0
  semestres.forEach(([ob, op], i) => {
    const año = Math.floor(i / 2) + 1
    const semestre = (i % 2) + 1
    const nombres: [string, Caracter][] = [...ob.map(n => [n, 'OB'] as [string, Caracter]), ...op.map(n => [n, 'OP'] as [string, Caracter])]
    nombres.forEach(([nombre, caracter], n) => {
      const codigo   = `${prefijo}${año}${semestre}${String(n + 1).padStart(2, '0')}`
      const sinProf  = año === 3 && semestre === 2 && n === 3
      const profesor = sinProf ? '' : pool[turno++ % pool.length]
      const alumnos  = caracter === 'OB' ? alumnosOB[año - 1] - n * 3 : 12 + ((año * 7 + n * 5) % 14)
      filas.push([codigo, nombre, caracter === 'OB' ? 6 : 3, profesor, [[grado, caracter, año, semestre, alumnos]]])
    })
  })
}

export const asignaturas: Asignatura[] = filas.map(([codigo, nombre, creditos, profesor, planes]) => ({
  codigo, nombre, creditos, profesor,
  planes: planes.map(([grado, caracter, año, semestre, alumnos]) => ({ grado, caracter, año, semestre, alumnos })),
}))

// Ofertas de una asignatura: una por cada semestre en que se imparte
export function ofertasDe(a: Asignatura): Oferta[] {
  const semestres = [...new Set(a.planes.map(p => p.semestre))].sort()
  return semestres.map(semestre => {
    const planes = a.planes.filter(p => p.semestre === semestre)
    return {
      codigo: a.codigo, nombre: a.nombre, creditos: a.creditos, profesor: a.profesor, semestre, planes,
      grados:  planes.map(p => p.grado),
      alumnos: planes.reduce((s, p) => s + p.alumnos, 0),
    }
  })
}

export const planEnGrado = (planes: PlanGrado[], grado: string) => planes.find(p => p.grado === grado)

export const cursoLabel    = (año: number) => ['1er Año', '2do Año', '3er Año', '4to Año'][año - 1]
export const semestreLabel = (sem: number) => `${sem}º Semestre`
