// Catálogo de espacios de la universidad (mockup).
// Aulas numeradas: grandes 80, medianas 56, resto 48 alumnos.
// Salas especiales (reuniones, laboratorios, deportivas...): capacidades estimadas.

export interface Aula {
  codigo: string
  nombre: string
  capacidad: number
  agrupacion: string
}

export const agrupaciones = [
  { id: '1',    nombre: 'Planta 1' },
  { id: '0',    nombre: 'Planta 0' },
  { id: '-1',   nombre: 'Planta -1' },
  { id: '-2',   nombre: 'Planta -2' },
  { id: 'lab',  nombre: 'Laboratorios Salud' },
  { id: 'res',  nombre: 'Residencia' },
  { id: 'dep',  nombre: 'Salas y pistas deportivas' },
]

const GRANDES  = ['1.1', '1.2', '1.3', '1.4', '-1.15', '-2.15']   // 80 alumnos
const MEDIANAS = ['-2.6', '1.5', '1.7', '1.10', '0.2', '0.4']     // 56 alumnos

const capacidadAula = (codigo: string) =>
  GRANDES.includes(codigo) ? 80 : MEDIANAS.includes(codigo) ? 56 : 48

const aula = (codigo: string, agrupacion: string, capacidad = capacidadAula(codigo), nombre = `Aula ${codigo}`): Aula =>
  ({ codigo, nombre, capacidad, agrupacion })

export const aulas: Aula[] = [
  // Planta 1
  aula('1.1', '1'), aula('1.2', '1'), aula('1.3', '1'), aula('1.4', '1'), aula('1.5', '1'),
  aula('1.6', '1'), aula('1.7', '1'), aula('1.8', '1'), aula('1.9', '1'), aula('1.10', '1'),
  aula('RADIO',  '1', 10, 'Sala de radio'),
  aula('SR-1.1', '1', 48, 'Sala de reuniones 1.1'),
  aula('SR-1.2', '1', 48, 'Sala de reuniones 1.2'),
  aula('SR-1.4', '1', 48, 'Sala de reuniones 1.4'),
  aula('SR-1.6', '1', 48, 'Sala de reuniones 1.6'),

  // Planta 0
  aula('0.2', '0'), aula('0.3', '0'), aula('0.4', '0'),
  aula('0.5', '0', 80, 'Sala de Eventos 0.5'),
  aula('0.6', '0'),
  aula('0.7', '0', 80, 'Sala de Eventos 0.7'),
  aula('0.8', '0'), aula('0.10', '0'), aula('0.12', '0'),
  aula('SR-0.2', '0', 48, 'Sala de reuniones 0.2'),
  aula('SR-0.3', '0', 48, 'Sala de reuniones 0.3'),
  aula('SR-0.4', '0', 48, 'Sala de reuniones 0.4'),
  aula('SR-0.5', '0', 48, 'Sala de reuniones 0.5'),
  aula('SR-0.6', '0', 48, 'Sala de reuniones 0.6'),

  // Planta -1
  aula('-1.1', '-1'), aula('-1.2', '-1'), aula('-1.3', '-1'), aula('-1.4', '-1'), aula('-1.5', '-1'),
  aula('-1.6', '-1'), aula('-1.7', '-1'), aula('-1.8', '-1'), aula('-1.9', '-1'), aula('-1.10', '-1'),
  aula('-1.11', '-1'), aula('-1.12', '-1'), aula('-1.13', '-1'), aula('-1.14', '-1'), aula('-1.15', '-1'),
  aula('BIOMEC', '-1', 30, 'Laboratorio de biomecánica'),
  aula('EXPO',   '-1', 50, 'Sala de exposiciones'),

  // Planta -2
  aula('-2.1', '-2', 48, 'Aula -2.1 (sin ordenadores)'),
  aula('-2.2', '-2'), aula('-2.4', '-2'), aula('-2.6', '-2'), aula('-2.15', '-2'),
  aula('TV',       '-2', 20,  'Estudio de televisión'),
  aula('BECARIOS', '-2', 15,  'Prácticas becarios'),
  aula('ACTOS-1',  '-2', 156, 'Salón de actos 1'),
  aula('ACTOS-2',  '-2', 332, 'Salón de actos 2'),

  // Laboratorios Salud
  aula('CAN',       'lab', 30, 'CAN'),
  aula('LAB-BROM',  'lab', 30, 'Laboratorio de bromatología'),
  aula('LAB-MICRO', 'lab', 30, 'Laboratorio de microbiología'),
  aula('LAB-BCM',   'lab', 30, 'Biología Celular y Molecular'),

  // Residencia
  aula('RES-1',     'res', 40, 'Aula Residencia 1'),
  aula('RES-2',     'res', 60, 'Aula Residencia 2'),
  aula('LAB-GASTR', 'res', 30, 'Laboratorio de Gastronomía'),

  // Salas y pistas deportivas
  aula('GIM',      'dep', 70, 'Gimnasio'),
  aula('PC-M1',    'dep', 30, 'Pista cubierta M1'),
  aula('PC-M2',    'dep', 30, 'Pista cubierta M2'),
  aula('PC-M3',    'dep', 30, 'Pista cubierta M3'),
  aula('PC-M4',    'dep', 30, 'Pista cubierta M4'),
  aula('PADEL-1',  'dep', 12, 'Pádel 1'),
  aula('PADEL-2',  'dep', 12, 'Pádel 2'),
  aula('ATLETISMO','dep', 40, 'Pista de atletismo'),
  aula('POLI-EXT', 'dep', 40, 'Pista polideportiva exterior'),
  aula('FITNESS',  'dep', 25, 'Sala fitness / wellness'),
]
