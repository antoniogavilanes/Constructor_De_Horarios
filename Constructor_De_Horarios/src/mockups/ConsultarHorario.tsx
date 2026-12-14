import { useState } from 'react'
import { BookOpen, User, DoorOpen, Calendar } from 'lucide-react'
import Navbar from './Navbar'
import './shared.css'
import './ConsultarHorario.css'
import { asignaturas, gradoColors, profesoresList, type Asignatura } from './asignaturasData'
import { aulas as aulasCatalogo } from './aulasData'

const dias = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes']

const franjas = [
  { id: '08:00', label: '08:00 - 09:00' },
  { id: '09:00', label: '09:00 - 10:00' },
  { id: '10:15', label: '10:15 - 11:15' },
  { id: '11:15', label: '11:15 - 12:15' },
  { id: '12:15', label: '12:15 - 13:15' },
  { id: '13:15', label: '13:15 - 14:15' },
  { id: '14:15', label: '14:15 - 15:15' },
  { id: '15:15', label: '15:15 - 16:15' },
  { id: '16:15', label: '16:15 - 17:15' },
  { id: '17:15', label: '17:15 - 18:15' },
  { id: '18:25', label: '18:25 - 19:25' },
  { id: '19:25', label: '19:25 - 20:25' },
]

// Sesión publicada: asignatura + aula elegida para ese día y franja
interface Asig extends Asignatura {
  aula: string
}

const A = Object.fromEntries(asignaturas.map(a => [a.codigo, a])) as Record<string, Asignatura>
const s = (codigo: string, aula: string): Asig => ({ ...A[codigo], aula })

// Horarios demo precargados (simulan lo que se guardó en GenerarHorario).
// Cada sesión lleva su propia aula; una misma asignatura puede usar aulas distintas
// según el día (p. ej. MAT101 o FIS301). Solo aparecen asignaturas con profesor.
const sesiones: Record<string, Asig> = {
  'MAT101-L': s('MAT101', '1.2'),       'MAT101-X': s('MAT101', '1.3'),
  'MAT102':   s('MAT102', '1.8'),
  'EST201':   s('EST201', 'ACTOS-1'),
  'PRG301':   s('PRG301', '-1.3'),
  'ING401':   s('ING401', '1.6'),
  'FIS301-M': s('FIS301', 'GIM'),       'FIS301-V': s('FIS301', '1.5'),
  'NUT101':   s('NUT101', '1.4'),
  'ECO101':   s('ECO101', '1.1'),
  'PSI201':   s('PSI201', 'RES-2'),
  'PSI101':   s('PSI101', '1.7'),
  'ALI101':   s('ALI101', 'LAB-BROM'),
  'MIC201':   s('MIC201', 'LAB-MICRO'),
  'GES301':   s('GES301', '0.3'),
}

const demo: Record<string, Record<string, Asig>> = {
  'GII|1|1':   { 'Lunes-08:00': sesiones['MAT101-L'], 'Miércoles-08:00': sesiones['MAT101-X'] },
  'GII|1|2':   { 'Martes-08:00': sesiones.MAT102, 'Jueves-09:00': sesiones.MAT102 },
  'GII|2|1':   { 'Lunes-10:15': sesiones.EST201, 'Jueves-10:15': sesiones.EST201 },
  'GII|3|1':   { 'Martes-11:15': sesiones.PRG301, 'Viernes-10:15': sesiones.PRG301 },
  'GII|4|2':   { 'Lunes-15:15': sesiones.ING401, 'Miércoles-14:15': sesiones.ING401 },
  'CAFYD|1|1': { 'Lunes-12:15': sesiones.ECO101, 'Miércoles-12:15': sesiones.ECO101 },
  'CAFYD|1|2': { 'Lunes-09:00': sesiones.NUT101, 'Jueves-09:00': sesiones.NUT101 },
  'CAFYD|2|1': { 'Martes-09:00': sesiones['FIS301-M'], 'Viernes-09:00': sesiones['FIS301-V'] },
  'CAFYD|2|2': { 'Lunes-13:15': sesiones.PSI201, 'Miércoles-13:15': sesiones.PSI201 },
  'GPSI|1|1':  { 'Martes-11:15': sesiones.PSI101, 'Jueves-11:15': sesiones.PSI101 },
  'GPSI|2|1':  { 'Lunes-10:15': sesiones.EST201, 'Jueves-10:15': sesiones.EST201 },
  'GPSI|2|2':  { 'Lunes-13:15': sesiones.PSI201, 'Miércoles-13:15': sesiones.PSI201 },
  'GCTA|1|1':  { 'Lunes-08:00': sesiones['MAT101-L'], 'Miércoles-08:00': sesiones['MAT101-X'], 'Martes-10:15': sesiones.ALI101, 'Jueves-10:15': sesiones.ALI101 },
  'GCTA|1|2':  { 'Lunes-09:00': sesiones.NUT101, 'Jueves-09:00': sesiones.NUT101 },
  'GCTA|2|2':  { 'Martes-16:15': sesiones.MIC201, 'Viernes-16:15': sesiones.MIC201 },
  'GADE|1|1':  { 'Lunes-12:15': sesiones.ECO101, 'Miércoles-12:15': sesiones.ECO101 },
  'GADE|2|1':  { 'Lunes-10:15': sesiones.EST201, 'Jueves-10:15': sesiones.EST201 },
  'GADE|3|2':  { 'Lunes-15:15': sesiones.GES301, 'Miércoles-15:15': sesiones.GES301 },
}

const profesores = [...profesoresList].sort()
// Solo se ofrecen en "Por Aula" las salas que tienen alguna sesión publicada
const aulasUsadas = new Set(Object.values(demo).flatMap(v => Object.values(v).map(a => a.aula)))
const aulas = aulasCatalogo.filter(au => aulasUsadas.has(au.codigo))

type ViewMode = 'grado' | 'profesor' | 'aula'

function computeSlots(
  mode: ViewMode,
  { grado, año, sem, prof, aula }: { grado: string; año: string; sem: string; prof: string; aula: string }
): Record<string, Asig[]> {
  if (mode === 'grado') {
    if (!grado || !año || !sem) return {}
    const slots = demo[`${grado}|${año}|${sem}`] ?? {}
    return Object.fromEntries(Object.entries(slots).map(([k, v]) => [k, [v]]))
  }
  const result: Record<string, Asig[]> = {}
  for (const slots of Object.values(demo)) {
    for (const [slotKey, asig] of Object.entries(slots)) {
      const hit = mode === 'profesor' ? (prof && asig.profesor === prof) : (aula && asig.aula === aula)
      if (!hit) continue
      if (!result[slotKey]) result[slotKey] = []
      if (!result[slotKey].some(a => a.codigo === asig.codigo)) result[slotKey].push(asig)
    }
  }
  return result
}

export default function ConsultarHorario() {
  const [viewMode, setViewMode] = useState<ViewMode>('grado')
  const [viewGrado, setViewGrado] = useState('')
  const [viewAño,   setViewAño]   = useState('')
  const [viewSem,   setViewSem]   = useState('')
  const [viewProf,  setViewProf]  = useState('')
  const [viewAula,  setViewAula]  = useState('')

  const hasSelection =
    (viewMode === 'grado'    && !!viewGrado && !!viewAño && !!viewSem) ||
    (viewMode === 'profesor' && !!viewProf) ||
    (viewMode === 'aula'     && !!viewAula)

  const slots = computeSlots(viewMode, { grado: viewGrado, año: viewAño, sem: viewSem, prof: viewProf, aula: viewAula })

  const accentColor = viewMode === 'grado' ? (gradoColors[viewGrado] ?? 'var(--navy)') : 'var(--navy)'

  const switchMode = (m: ViewMode) => {
    setViewMode(m)
    setViewGrado(''); setViewAño(''); setViewSem('')
    setViewProf('');  setViewAula('')
  }

  return (
    <div className="mock-page ch-page">
      <Navbar />
      <main className="ch-main">

        {/* ── Zona fija ── */}
        <div className="ch-sticky">
          <div className="ch-top-row">
            <h2 className="ch-title">Consultar Horario</h2>
          </div>

          {/* Tabs de modo */}
          <div className="ch-mode-tabs">
            <button className={`ch-mode-tab ${viewMode === 'grado' ? 'ch-mode-tab-active' : ''}`} onClick={() => switchMode('grado')}>
              <BookOpen size={13} /> Por Grado
            </button>
            <button className={`ch-mode-tab ${viewMode === 'profesor' ? 'ch-mode-tab-active' : ''}`} onClick={() => switchMode('profesor')}>
              <User size={13} /> Por Profesor
            </button>
            <button className={`ch-mode-tab ${viewMode === 'aula' ? 'ch-mode-tab-active' : ''}`} onClick={() => switchMode('aula')}>
              <DoorOpen size={13} /> Por Aula
            </button>
          </div>

          {/* Filtros según modo */}
          <div className="ch-filters">
            {viewMode === 'grado' && (<>
              <select className="mock-input mock-select ch-select" value={viewGrado}
                onChange={e => { setViewGrado(e.target.value); setViewAño(''); setViewSem('') }}>
                <option value="">Selecciona un grado</option>
                {Object.keys(gradoColors).map(g => <option key={g} value={g}>{g}</option>)}
              </select>
              <select className="mock-input mock-select ch-select" value={viewAño}
                onChange={e => { setViewAño(e.target.value); setViewSem('') }} disabled={!viewGrado}>
                <option value="">Año</option>
                {[1, 2, 3, 4].map(n => <option key={n} value={n}>Año {n}</option>)}
              </select>
              <select className="mock-input mock-select ch-select" value={viewSem}
                onChange={e => setViewSem(e.target.value)} disabled={!viewAño}>
                <option value="">Semestre</option>
                {[1, 2].map(s => <option key={s} value={s}>Semestre {s}</option>)}
              </select>
              {hasSelection && (
                <span className="ch-view-chip" style={{ background: gradoColors[viewGrado] }}>
                  {viewGrado} · Año {viewAño} · Sem {viewSem}
                </span>
              )}
            </>)}

            {viewMode === 'profesor' && (
              <select className="mock-input mock-select ch-select ch-select-wide" value={viewProf}
                onChange={e => setViewProf(e.target.value)}>
                <option value="">Selecciona un profesor</option>
                {profesores.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            )}

            {viewMode === 'aula' && (
              <select className="mock-input mock-select ch-select" value={viewAula}
                onChange={e => setViewAula(e.target.value)}>
                <option value="">Selecciona un aula</option>
                {aulas.map(a => <option key={a.codigo} value={a.codigo}>{a.codigo} — {a.nombre} ({a.capacidad})</option>)}
              </select>
            )}
          </div>
        </div>

        {/* ── Zona scrollable ── */}
        <div className="ch-body">
          {!hasSelection ? (
            <div className="ch-empty-state">
              <Calendar size={44} className="ch-empty-icon" />
              <h3 className="ch-empty-title">
                {viewMode === 'grado'    ? 'Selecciona un grado, año y semestre' :
                 viewMode === 'profesor' ? 'Selecciona un profesor'              :
                                          'Selecciona un aula'}
              </h3>
              <p className="ch-empty-desc">Aquí aparecerá el horario correspondiente</p>
            </div>
          ) : (
            <div className="ch-grid-wrap">
              <table className="ch-grid">
                <thead>
                  <tr>
                    <th className="ch-th-hora" />
                    {dias.map(d => (
                      <th key={d} className="ch-th-dia" style={{ borderBottom: `3px solid ${accentColor}` }}>
                        {d}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {franjas.map(f => (
                    <tr key={f.id}>
                      <td className="ch-td-hora">{f.label}</td>
                      {dias.map(d => {
                        const slotKey = `${d}-${f.id}`
                        const celda   = slots[slotKey] ?? []
                        return (
                          <td key={d} className={`ch-cell ${celda.length > 0 ? 'ch-cell-filled' : 'ch-cell-empty'}`}>
                            {celda.length > 0 && (
                              <div className="ch-cell-slots">
                                {celda.map(asig => {
                                  const color = viewMode === 'grado' ? accentColor : gradoColors[asig.grados[0]]
                                  return (
                                    <div key={asig.codigo} className="ch-slot" style={{ background: color }}>
                                      <span className="ch-slot-code">{asig.codigo}</span>
                                      <span className="ch-slot-name">{asig.nombre}</span>
                                      {viewMode === 'grado' ? (
                                        <span className="ch-slot-meta">
                                          {asig.profesor.split(' ')[0]} · {asig.aula}
                                        </span>
                                      ) : (
                                        <div className="ch-slot-chips">
                                          {asig.grados.map(g => (
                                            <span key={g} className="ch-grado-chip"
                                              style={{ background: gradoColors[g] }}>{g}
                                            </span>
                                          ))}
                                          {viewMode === 'profesor' && (
                                            <span className="ch-aula-chip">{asig.aula}</span>
                                          )}
                                        </div>
                                      )}
                                    </div>
                                  )
                                })}
                              </div>
                            )}
                          </td>
                        )
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </main>
    </div>
  )
}
