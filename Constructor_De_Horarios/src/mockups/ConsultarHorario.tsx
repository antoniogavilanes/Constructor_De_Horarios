import { useState } from 'react'
import { BookOpen, User, DoorOpen, Calendar } from 'lucide-react'
import Navbar from './Navbar'
import './shared.css'
import './ConsultarHorario.css'
import { asignaturas, gradoColors, profesoresList, ofertasDe, type Oferta, type Caracter } from './asignaturasData'
import { aulas as aulasCatalogo } from './aulasData'
import GradoChip, { CaracterBadge } from './GradoChip'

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

// Sesión publicada: oferta (asignatura en un semestre) + aula elegida para ese día y franja
interface Asig extends Oferta {
  aula: string
}

const ofertas = asignaturas.flatMap(ofertasDe)

// Horario demo publicado (simula lo que se guardó en GenerarHorario):
// [código, semestre, franja, aula]. Cada sesión lleva su propia aula; una misma
// asignatura puede usar aulas distintas según el día (p. ej. MAT101 o FIS301).
// La sesión aparece en la vista de TODOS los grados de la oferta.
const publicadas: [string, number, string, string][] = [
  ['MAT101', 1, 'Lunes-08:00', '1.2'],          ['MAT101', 1, 'Miércoles-08:00', '1.3'],
  ['MAT102', 2, 'Martes-08:00', '1.8'],         ['MAT102', 2, 'Jueves-09:00', '1.8'],
  ['EST201', 1, 'Lunes-10:15', 'ACTOS-1'],      ['EST201', 1, 'Jueves-10:15', 'ACTOS-1'],
  ['EST201', 2, 'Martes-12:15', '1.1'],         ['EST201', 2, 'Viernes-12:15', '1.1'],
  ['PRG301', 1, 'Martes-11:15', '-1.3'],        ['PRG301', 1, 'Viernes-10:15', '-1.3'],
  ['ING401', 2, 'Lunes-15:15', '1.6'],          ['ING401', 2, 'Miércoles-14:15', '1.6'],
  ['ECO101', 1, 'Lunes-12:15', '1.1'],          ['ECO101', 1, 'Miércoles-12:15', '1.1'],
  ['NUT101', 2, 'Lunes-09:00', '1.4'],          ['NUT101', 2, 'Jueves-09:00', '1.4'],
  ['FIS301', 1, 'Martes-09:00', 'GIM'],         ['FIS301', 1, 'Viernes-09:00', '1.5'],
  ['PSI201', 2, 'Lunes-13:15', 'RES-2'],        ['PSI201', 2, 'Miércoles-13:15', 'RES-2'],
  ['PSI101', 1, 'Martes-11:15', '1.7'],         ['PSI101', 1, 'Jueves-11:15', '1.7'],
  ['ALI101', 1, 'Martes-10:15', 'LAB-BROM'],    ['ALI101', 1, 'Jueves-10:15', 'LAB-BROM'],
  ['MIC201', 2, 'Martes-16:15', 'LAB-MICRO'],   ['MIC201', 2, 'Viernes-16:15', 'LAB-MICRO'],
  ['GES301', 2, 'Lunes-15:15', '0.3'],          ['GES301', 2, 'Miércoles-15:15', '0.3'],
  // GII 4º Sem 1: una obligatoria y dos optativas a la misma hora (permitido, con aviso)
  ['INF401', 1, 'Martes-09:00', '1.6'],         ['INF401', 1, 'Jueves-09:00', '1.6'],
  ['INF402', 1, 'Martes-09:00', '1.8'],         ['INF404', 1, 'Martes-09:00', '-1.4'],
  ['INF405', 1, 'Miércoles-10:15', '-1.5'],
]

const demo: Record<string, Record<string, Asig[]>> = {}
for (const [codigo, semestre, slot, aula] of publicadas) {
  const oferta = ofertas.find(o => o.codigo === codigo && o.semestre === semestre)
  if (!oferta) continue
  for (const p of oferta.planes) {
    const key = `${p.grado}|${p.año}|${p.semestre}`
    demo[key] ??= {}
    demo[key][slot] = [...(demo[key][slot] ?? []), { ...oferta, aula }]
  }
}

const caracterEn = (a: Asig, grado: string): Caracter =>
  a.planes.find(p => p.grado === grado)?.caracter ?? 'OB'

const profesores = [...profesoresList].sort()
// Solo se ofrecen en "Por Aula" las salas que tienen alguna sesión publicada
const aulasUsadas = new Set(publicadas.map(p => p[3]))
const aulas = aulasCatalogo.filter(au => aulasUsadas.has(au.codigo))

type ViewMode = 'grado' | 'profesor' | 'aula'

function computeSlots(
  mode: ViewMode,
  { grado, año, sem, prof, aula }: { grado: string; año: string; sem: string; prof: string; aula: string }
): Record<string, Asig[]> {
  if (!sem) return {}
  if (mode === 'grado') {
    if (!grado || !año) return {}
    return demo[`${grado}|${año}|${sem}`] ?? {}
  }
  // Por profesor / aula: se recorren todas las vistas del semestre elegido
  const result: Record<string, Asig[]> = {}
  for (const [key, slots] of Object.entries(demo)) {
    if (key.split('|')[2] !== sem) continue
    for (const [slotKey, celda] of Object.entries(slots)) {
      for (const asig of celda) {
        const hit = mode === 'profesor' ? (prof && asig.profesor === prof) : (aula && asig.aula === aula)
        if (!hit) continue
        result[slotKey] ??= []
        if (!result[slotKey].some(a => a.codigo === asig.codigo)) result[slotKey].push(asig)
      }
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
    (viewMode === 'profesor' && !!viewProf && !!viewSem) ||
    (viewMode === 'aula'     && !!viewAula && !!viewSem)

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

            {/* Profesor y aula también dependen del semestre: el Lunes 8:00 de cada semestre es distinto */}
            {viewMode !== 'grado' && (
              <select className="mock-input mock-select ch-select" value={viewSem}
                onChange={e => setViewSem(e.target.value)}>
                <option value="">Semestre</option>
                {[1, 2].map(s => <option key={s} value={s}>Semestre {s}</option>)}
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
                 viewMode === 'profesor' ? 'Selecciona un profesor y un semestre' :
                                          'Selecciona un aula y un semestre'}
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
                                  // En la vista por grado, las optativas se dibujan con contorno
                                  const op    = viewMode === 'grado' && caracterEn(asig, viewGrado) === 'OP'
                                  return (
                                    <div
                                      key={asig.codigo}
                                      className={`ch-slot ${op ? 'ch-slot-op' : ''}`}
                                      style={op ? { borderColor: color, color } : { background: color }}
                                    >
                                      <span className="ch-slot-code">
                                        {asig.codigo}
                                        {viewMode === 'grado' && <> <CaracterBadge caracter={caracterEn(asig, viewGrado)} /></>}
                                      </span>
                                      <span className="ch-slot-name">{asig.nombre}</span>
                                      {viewMode === 'grado' ? (
                                        <span className="ch-slot-meta">
                                          {asig.profesor.split(' ')[0]} · {asig.aula}
                                        </span>
                                      ) : (
                                        <div className="ch-slot-chips">
                                          {asig.planes.map(p => <GradoChip key={p.grado} plan={p} className="ch-grado-chip" />)}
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
