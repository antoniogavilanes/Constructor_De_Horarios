import { useState } from 'react'
import { GripVertical, X, Save, CheckCircle2, AlertTriangle, Calendar, MapPin, Users, Search, Info } from 'lucide-react'
import Navbar from './Navbar'
import './shared.css'
import './GenerarHorario.css'
import { aulas as aulasCatalogo, agrupaciones } from './aulasData'
import {
  asignaturas, gradoColors, ofertasDe, planEnGrado,
  type Oferta, type PlanGrado, type Caracter,
} from './asignaturasData'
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

// Lo que se arrastra es una OFERTA: la asignatura en un semestre concreto,
// con todos los grados que la cursan en ese semestre (comparten sesión).
type Asig = Oferta

// Sesión colocada en la rejilla: la oferta + el aula elegida para ese día y franja
interface Colocada extends Asig {
  aula: string
}

const ofertasTodas  = asignaturas.flatMap(ofertasDe)
const capacidadAula = new Map(aulasCatalogo.map(au => [au.codigo, au.capacidad]))

// viewKey = `${grado}|${año}|${semestre}`, slotKey = `${dia}-${franja.id}`
type Horario = Record<string, Record<string, Colocada[]>>

const claveVista  = (p: PlanGrado) => `${p.grado}|${p.año}|${p.semestre}`
const semDeVista  = (viewKey: string) => Number(viewKey.split('|')[2])
const textoVista  = (viewKey: string) => { const [g, a, s] = viewKey.split('|'); return `${g} · ${a}º · Sem ${s}` }
const caracterEn  = (c: Asig, viewKey: string): Caracter | undefined => {
  const [g, a, s] = viewKey.split('|')
  return c.planes.find(p => p.grado === g && p.año === Number(a) && p.semestre === Number(s))?.caracter
}

interface Conflicto {
  dia: string
  franjaId: string
  semestre: number
  tipo: 'profesor' | 'aula' | 'grupo'
  recurso: string
  items: Colocada[]
}

// Aviso (no es conflicto): obligatoria y optativa(s) a la misma hora en la misma vista
interface Aviso {
  dia: string
  franjaId: string
  vista: string
  ob: Colocada[]
  op: Colocada[]
}

// Sesiones únicas (por código) en un slot y semestre, mirando todos los horarios.
// Una asignatura compartida entre grados cuenta una sola vez. Los semestres no se
// mezclan: el Lunes 8:00 del semestre 1 y el del semestre 2 son momentos distintos.
function sesionesEnSlot(horario: Horario, slot: string, semestre: number): Colocada[] {
  const byCode = new Map<string, Colocada>()
  for (const [key, slots] of Object.entries(horario)) {
    if (semDeVista(key) !== semestre) continue
    for (const c of (slots[slot] ?? [])) {
      if (!byCode.has(c.codigo)) byCode.set(c.codigo, c)
    }
  }
  return [...byCode.values()]
}

function detectarConflictos(horario: Horario): { conflictos: Conflicto[]; avisos: Aviso[] } {
  const conflictos: Conflicto[] = []
  const avisos: Aviso[] = []

  for (const semestre of [1, 2]) {
    for (const d of dias) {
      for (const f of franjas) {
        const slot    = `${d}-${f.id}`
        const uniques = sesionesEnSlot(horario, slot, semestre)

        // Profesor: mismo profesor en 2+ asignaturas distintas a la vez
        const byProf = new Map<string, Colocada[]>()
        for (const s of uniques) {
          if (!s.profesor) continue
          byProf.set(s.profesor, [...(byProf.get(s.profesor) ?? []), s])
        }
        for (const [prof, items] of byProf) {
          if (items.length > 1) conflictos.push({ dia: d, franjaId: f.id, semestre, tipo: 'profesor', recurso: prof, items })
        }

        // Aula: misma aula con 2+ asignaturas distintas a la vez
        const byAula = new Map<string, Colocada[]>()
        for (const s of uniques) {
          if (!s.aula) continue
          byAula.set(s.aula, [...(byAula.get(s.aula) ?? []), s])
        }
        for (const [aula, items] of byAula) {
          if (items.length > 1) conflictos.push({ dia: d, franjaId: f.id, semestre, tipo: 'aula', recurso: aula, items })
        }

        // Grupo de alumnos (por vista): 2+ obligatorias a la vez = conflicto;
        // obligatoria + optativa(s) = aviso; optativas entre sí = permitido
        for (const [key, slots] of Object.entries(horario)) {
          if (semDeVista(key) !== semestre) continue
          const celda = slots[slot] ?? []
          const ob = celda.filter(c => caracterEn(c, key) === 'OB')
          const op = celda.filter(c => caracterEn(c, key) === 'OP')
          if (ob.length > 1) conflictos.push({ dia: d, franjaId: f.id, semestre, tipo: 'grupo', recurso: textoVista(key), items: ob })
          else if (ob.length === 1 && op.length > 0) avisos.push({ dia: d, franjaId: f.id, vista: key, ob, op })
        }
      }
    }
  }

  return { conflictos, avisos }
}

const tipoLabel = { profesor: 'Profesor', aula: 'Aula', grupo: 'Obligatorias solapadas' }

export default function GenerarHorario() {
  const [horario,     setHorario]     = useState<Horario>({})
  const [dragging,    setDragging]    = useState<Asig | null>(null)
  const [dragOver,    setDragOver]    = useState<string | null>(null)
  const [filterGrado, setFilterGrado] = useState('')
  const [filterAño,   setFilterAño]   = useState('')
  const [filterSem,   setFilterSem]   = useState('')
  const [viewGrado,   setViewGrado]   = useState('')
  const [viewAño,     setViewAño]     = useState('')
  const [viewSem,     setViewSem]     = useState('')
  const [saved,       setSaved]       = useState(false)
  // Selector de aula: se abre al soltar una asignatura o al pulsar el aula de una sesión
  const [eligiendoAula, setEligiendoAula] = useState<{ slotKey: string; asig: Asig; aulaActual?: string } | null>(null)
  const [tabAgrup,      setTabAgrup]      = useState('')
  const [buscarAula,    setBuscarAula]    = useState('')

  const viewKey     = viewGrado && viewAño && viewSem ? `${viewGrado}|${viewAño}|${viewSem}` : ''
  const vistaActual = viewKey ? (horario[viewKey] ?? {}) : {}
  const hasView     = !!viewKey

  // Con una vista seleccionada, la barra lateral solo muestra las asignaturas de esa vista
  const fGrado = hasView ? viewGrado : filterGrado
  const fAño   = hasView ? viewAño   : filterAño
  const fSem   = hasView ? viewSem   : filterSem

  const sidebarAsigs = ofertasTodas.filter(o => o.planes.some(p =>
    (!fGrado || p.grado    === fGrado) &&
    (!fAño   || p.año      === Number(fAño)) &&
    (!fSem   || p.semestre === Number(fSem))
  ))
  const sinProfesor = sidebarAsigs.filter(a => !a.profesor).length

  // En una vista, la barra lateral se separa en Obligatorias y Optativas
  const grupoSidebar = hasView
    ? (['OB', 'OP'] as Caracter[]).map(car => ({
        car, items: sidebarAsigs.filter(o => caracterEn(o, viewKey) === car),
      })).filter(g => g.items.length > 0)
    : [{ car: null, items: sidebarAsigs }]

  const placedCodes = new Set(Object.values(vistaActual).flat().map(a => a.codigo))
  const placedView  = placedCodes.size
  const { conflictos, avisos } = detectarConflictos(horario)

  const perteneceAVista = (a: Asig) => caracterEn(a, viewKey) !== undefined

  const abrirSelectorAula = (slotKey: string, asig: Asig, aulaActual?: string) => {
    setTabAgrup('')
    setBuscarAula('')
    setEligiendoAula({ slotKey, asig, aulaActual })
  }

  const handleDrop = (slotKey: string) => {
    if (!dragging || !viewKey) return
    // Solo asignaturas con profesor y que pertenezcan a la vista (grado, año y semestre)
    if (!dragging.profesor || !perteneceAVista(dragging)) return
    const currentSlot = vistaActual[slotKey] ?? []
    // No agregar la misma asig dos veces en el mismo slot
    if (currentSlot.some(a => a.codigo === dragging.codigo)) return
    abrirSelectorAula(slotKey, dragging)
    setDragging(null)
    setDragOver(null)
  }

  // Aulas ocupadas en una franja (del mismo semestre) por otras asignaturas
  const ocupacionAulas = (slotKey: string, excluirCodigo: string, semestre: number) => {
    const map = new Map<string, Colocada>()
    for (const s of sesionesEnSlot(horario, slotKey, semestre)) {
      if (s.codigo !== excluirCodigo) map.set(s.aula, s)
    }
    return map
  }

  const colocarConAula = (slotKey: string, asig: Asig, aula: string) => {
    const sesion: Colocada = { ...asig, aula }
    setHorario(prev => {
      const next = { ...prev }
      // Destinos: la vista de cada grado de la oferta (comparten sesión)
      const destinos = new Set(asig.planes.map(claveVista))
      for (const key of destinos) {
        const slot    = next[key]?.[slotKey] ?? []
        const sinEsta = slot.filter(a => a.codigo !== asig.codigo)
        next[key] = { ...(next[key] ?? {}), [slotKey]: [...sinEsta, sesion] }
      }
      return next
    })
    setEligiendoAula(null)
  }

  const removeFromGrid = (slotKey: string, codigo: string) => {
    const removed = (vistaActual[slotKey] ?? []).find(a => a.codigo === codigo)
    if (!removed) return
    setHorario(prev => {
      const next = { ...prev }
      // Se quita de todos los grados que comparten la sesión
      for (const key of removed.planes.map(claveVista)) {
        const filtered = (next[key]?.[slotKey] ?? []).filter(a => a.codigo !== codigo)
        const slots = { ...(next[key] ?? {}) }
        if (filtered.length === 0) delete slots[slotKey]
        else slots[slotKey] = filtered
        next[key] = slots
      }
      return next
    })
  }

  const limpiarVista = () => {
    if (!viewKey) return
    setHorario(prev => { const n = { ...prev }; delete n[viewKey]; return n })
  }

  return (
    <div className="mock-page gh-page">
      <Navbar />
      <div className="gh-layout">

        {/* ── Sidebar ── */}
        <aside className="gh-sidebar">
          <div className="gh-sidebar-sticky">
            <div className="gh-sidebar-header">
              <h2 className="gh-sidebar-title">Asignaturas</h2>
              <span className="gh-pending-badge">{sidebarAsigs.length}</span>
            </div>

            <div className="gh-sidebar-filters">
              <select className="mock-input mock-select" value={fGrado} disabled={hasView} onChange={e => setFilterGrado(e.target.value)}>
                <option value="">Todos los grados</option>
                {Object.keys(gradoColors).map(g => <option key={g} value={g}>{g}</option>)}
              </select>
              <select className="mock-input mock-select" value={fAño} disabled={hasView} onChange={e => setFilterAño(e.target.value)}>
                <option value="">Todos los años</option>
                {[1, 2, 3, 4].map(a => <option key={a} value={a}>Año {a}</option>)}
              </select>
              <select className="mock-input mock-select" value={fSem} disabled={hasView} onChange={e => setFilterSem(e.target.value)}>
                <option value="">Todos los semestres</option>
                {[1, 2].map(s => <option key={s} value={s}>Semestre {s}</option>)}
              </select>
            </div>

            <p className="gh-sidebar-hint">
              {hasView ? 'Asignaturas del horario seleccionado · arrastra al horario' : 'Selecciona un horario para empezar a colocar'}
            </p>
            {sinProfesor > 0 && (
              <p className="gh-sidebar-warn">
                <AlertTriangle size={11} /> {sinProfesor} sin profesor: asígnalo en Gestionar Asignaciones
              </p>
            )}
          </div>

          <div className="gh-cards">
            {grupoSidebar.map(grupo => (
              <div key={grupo.car ?? 'todas'} className="gh-cards-group">
                {grupo.car && (
                  <div className="gh-cards-group-title">
                    <CaracterBadge caracter={grupo.car} />
                    {grupo.car === 'OB' ? 'Obligatorias' : 'Optativas'}
                    <span className="gh-cards-group-count">{grupo.items.length}</span>
                  </div>
                )}
                {grupo.items.map(a => {
                  const arrastrable = !!a.profesor
                  const planVista   = hasView ? planEnGrado(a.planes, viewGrado) : undefined
                  return (
                    <div
                      key={`${a.codigo}-${a.semestre}`}
                      className={`gh-subject-card ${arrastrable ? '' : 'gh-subject-card-disabled'}`}
                      draggable={arrastrable}
                      onDragStart={() => setDragging(a)}
                      onDragEnd={() => { setDragging(null); setDragOver(null) }}
                      style={{ borderLeftColor: gradoColors[a.grados[0]] }}
                      title={arrastrable ? undefined : 'Sin profesor asignado'}
                    >
                      <GripVertical size={14} className="gh-grip" />
                      <div className="gh-subject-info">
                        <div className="gh-subject-top">
                          <span className="gh-subject-code">{a.codigo}</span>
                          <div className="gh-grado-chips">
                            {a.planes.map(p => <GradoChip key={p.grado} plan={p} className="gh-grado-chip" />)}
                          </div>
                        </div>
                        <div className="gh-subject-name">{a.nombre}</div>
                        <div className="gh-subject-meta">
                          {planVista ? `${planVista.año}º curso` : `Sem ${a.semestre}`} · <Users size={9} /> {a.alumnos}
                          {a.grados.length > 1 && <> · comparte sesión</>}
                        </div>
                        <div className={`gh-subject-prof ${a.profesor ? '' : 'gh-subject-prof-missing'}`}>
                          {a.profesor || 'Sin profesor'}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            ))}
            {sidebarAsigs.length === 0 && (
              <div className="gh-all-placed">
                <CheckCircle2 size={20} className="gh-check-icon" />
                <span>Sin pendientes</span>
              </div>
            )}
          </div>

          {placedView > 0 && (
            <button className="mock-btn mock-btn-outline gh-clear-btn" onClick={limpiarVista}>
              <X size={13} /> Limpiar vista
            </button>
          )}
        </aside>

        {/* ── Main ── */}
        <main className="gh-main">

          {/* Zona fija: cabecera + selectores */}
          <div className="gh-main-sticky">
            <div className="gh-main-header">
              <h2 className="gh-main-title">Horario Semanal</h2>
              <button
                className={`mock-btn ${saved ? 'gh-btn-saved' : 'mock-btn-primary'}`}
                onClick={() => { setSaved(true); setTimeout(() => setSaved(false), 2000) }}
              >
                {saved
                  ? <><CheckCircle2 size={14} /> Guardado</>
                  : <><Save size={14} /> Guardar</>}
              </button>
            </div>

            <div className="gh-view-controls">
              <select
                className="mock-input mock-select gh-view-select"
                value={viewGrado}
                onChange={e => { setViewGrado(e.target.value); setViewAño(''); setViewSem('') }}
              >
                <option value="">Selecciona un grado</option>
                {Object.keys(gradoColors).map(g => <option key={g} value={g}>{g}</option>)}
              </select>
              <select
                className="mock-input mock-select gh-view-select"
                value={viewAño}
                onChange={e => { setViewAño(e.target.value); setViewSem('') }}
                disabled={!viewGrado}
              >
                <option value="">Año</option>
                {[1, 2, 3, 4].map(a => <option key={a} value={a}>Año {a}</option>)}
              </select>
              <select
                className="mock-input mock-select gh-view-select"
                value={viewSem}
                onChange={e => setViewSem(e.target.value)}
                disabled={!viewAño}
              >
                <option value="">Semestre</option>
                {[1, 2].map(s => <option key={s} value={s}>Semestre {s}</option>)}
              </select>
              {hasView && (
                <span className="gh-view-chip" style={{ background: gradoColors[viewGrado] }}>
                  {viewGrado} · Año {viewAño} · Sem {viewSem}
                </span>
              )}
            </div>
          </div>

          {/* Zona scrollable: grid + conflictos */}
          <div className="gh-main-body">
          {hasView ? (
            <>
              {/* Grid */}
              <div className="gh-grid-wrap">
                <table className="gh-grid">
                  <thead>
                    <tr>
                      <th className="gh-th-hora"></th>
                      {dias.map(d => (
                        <th
                          key={d}
                          className="gh-th-dia"
                          style={{ borderBottom: `3px solid ${gradoColors[viewGrado]}` }}
                        >
                          {d}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {franjas.map(f => (
                      <tr key={f.id}>
                        <td className="gh-td-hora">{f.label}</td>
                        {dias.map(d => {
                          const slotKey  = `${d}-${f.id}`
                          const celda    = vistaActual[slotKey] ?? []
                          const occupied = celda.length > 0
                          const nOB      = celda.filter(c => caracterEn(c, viewKey) === 'OB').length
                          const nOP      = celda.length - nOB
                          const estado   = nOB > 1 ? 'gh-cell-conflict' : nOB === 1 && nOP > 0 ? 'gh-cell-aviso' : ''
                          const isOver   = dragOver === slotKey && !!dragging &&
                            !celda.some(a => a.codigo === dragging.codigo)
                          return (
                            <td
                              key={d}
                              className={`gh-cell ${occupied ? 'gh-cell-filled' : 'gh-cell-empty'} ${estado} ${isOver ? 'gh-cell-dragover' : ''}`}
                              onDragOver={e => { e.preventDefault(); setDragOver(slotKey) }}
                              onDragLeave={e => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setDragOver(null) }}
                              onDrop={() => handleDrop(slotKey)}
                            >
                              {occupied && (
                                <div className="gh-cell-slots">
                                  {celda.map(asig => {
                                    const car    = caracterEn(asig, viewKey) ?? 'OB'
                                    const cap    = capacidadAula.get(asig.aula) ?? 0
                                    const excede = asig.alumnos > cap
                                    return (
                                      <div
                                        key={asig.codigo}
                                        className={`gh-slot ${car === 'OP' ? 'gh-slot-op' : ''}`}
                                        style={car === 'OB'
                                          ? { background: gradoColors[viewGrado] }
                                          : { borderColor: gradoColors[viewGrado], color: gradoColors[viewGrado] }}
                                      >
                                        <button
                                          className="gh-slot-remove"
                                          onClick={() => removeFromGrid(slotKey, asig.codigo)}
                                          title="Quitar"
                                        >
                                          <X size={9} />
                                        </button>
                                        <span className="gh-slot-code">
                                          {asig.codigo} <CaracterBadge caracter={car} />
                                        </span>
                                        <span className="gh-slot-name">{asig.nombre}</span>
                                        {asig.profesor && (
                                          <span className="gh-slot-prof">{asig.profesor.split(' ')[0]}</span>
                                        )}
                                        <button
                                          className={`gh-slot-aula ${excede ? 'gh-slot-aula-over' : ''}`}
                                          title={excede
                                            ? `Aforo superado: ${cap} plazas para ${asig.alumnos} alumnos · pulsa para cambiar el aula`
                                            : 'Cambiar aula'}
                                          onClick={() => abrirSelectorAula(slotKey, asig, asig.aula)}
                                        >
                                          {excede ? <AlertTriangle size={9} /> : <MapPin size={9} />} {asig.aula}
                                        </button>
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
            </>
          ) : (
            <div className="gh-empty-state">
              <Calendar size={44} className="gh-empty-icon" />
              <h3 className="gh-empty-title">Selecciona un horario</h3>
              <p className="gh-empty-desc">Elige un grado, año y semestre para ver y construir el horario</p>
            </div>
          )}

          {/* ── Validador de conflictos ── */}
          {conflictos.length > 0 && (
            <div className="gh-conflicts-section">
              <div className="gh-conflicts-header">
                <AlertTriangle size={15} />
                <span>
                  {conflictos.length} conflicto{conflictos.length !== 1 ? 's' : ''} detectado{conflictos.length !== 1 ? 's' : ''} en tiempo real
                </span>
              </div>

              <div className="gh-conflict-list">
                {conflictos.map((c, i) => {
                  const franjaLabel = franjas.find(f => f.id === c.franjaId)?.label ?? c.franjaId
                  return (
                    <div key={i} className="gh-conflict-card">

                      <div className="gh-conflict-info">
                        <div className="gh-conflict-title">
                          <AlertTriangle size={12} className="gh-conflict-warn-icon" />
                          <strong>{tipoLabel[c.tipo]}:</strong>&nbsp;{c.recurso}
                        </div>
                        <div className="gh-conflict-when">{c.dia} · {franjaLabel} · Semestre {c.semestre}</div>

                        <div className="gh-conflict-asig-row">
                          {c.items.map((asig, j) => (
                            <div key={j} className="gh-conflict-asig" style={{ borderLeftColor: gradoColors[asig.grados[0]] }}>
                              <span className="gh-conflict-code">{asig.codigo}</span>
                              <span className="gh-conflict-name">{asig.nombre}</span>
                              <div className="gh-grado-chips" style={{ marginTop: 2 }}>
                                {asig.planes.map(p => <GradoChip key={p.grado} plan={p} className="gh-grado-chip" />)}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Mini tabla 5×12 */}
                      <div className="gh-mini-grid">
                        <div className="gh-mini-header-row">
                          {dias.map(d => (
                            <div key={d} className={`gh-mini-head ${d === c.dia ? 'gh-mini-head-active' : ''}`}>
                              {d.slice(0, 2)}
                            </div>
                          ))}
                        </div>
                        {franjas.map(f => (
                          <div key={f.id} className="gh-mini-row">
                            {dias.map(d => (
                              <div
                                key={d}
                                className={`gh-mini-cell ${d === c.dia && f.id === c.franjaId ? 'gh-mini-cell-conflict' : 'gh-mini-cell-empty'}`}
                              />
                            ))}
                          </div>
                        ))}
                      </div>

                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {/* ── Avisos: obligatoria + optativa a la misma hora (no es conflicto) ── */}
          {avisos.length > 0 && (
            <div className="gh-avisos-section">
              <div className="gh-avisos-header">
                <Info size={15} />
                <span>{avisos.length} aviso{avisos.length !== 1 ? 's' : ''}: obligatoria y optativa a la misma hora</span>
              </div>
              <ul className="gh-avisos-list">
                {avisos.map((a, i) => {
                  const franjaLabel = franjas.find(f => f.id === a.franjaId)?.label ?? a.franjaId
                  return (
                    <li key={i}>
                      <strong>{textoVista(a.vista)}</strong> · {a.dia} {franjaLabel}:&nbsp;
                      {a.ob[0].codigo} <CaracterBadge caracter="OB" /> coincide con&nbsp;
                      {a.op.map(o => o.codigo).join(', ')} <CaracterBadge caracter="OP" />
                    </li>
                  )
                })}
              </ul>
            </div>
          )}

          </div>{/* gh-main-body */}
        </main>
      </div>

      {/* ── Selector de aula ── */}
      {eligiendoAula && (() => {
        const { slotKey, asig, aulaActual } = eligiendoAula
        const [dia, franjaId] = [slotKey.slice(0, slotKey.indexOf('-')), slotKey.slice(slotKey.indexOf('-') + 1)]
        const franjaLabel = franjas.find(f => f.id === franjaId)?.label ?? franjaId
        const ocupadas = ocupacionAulas(slotKey, asig.codigo, asig.semestre)
        const cabe     = (capacidad: number) => capacidad >= asig.alumnos
        const validas  = aulasCatalogo.filter(au => !ocupadas.has(au.codigo) && cabe(au.capacidad))
        // Recomendadas: libres y con capacidad suficiente, priorizando el menor desperdicio de plazas
        const recomendadas = [...validas].sort((a, b) => a.capacidad - b.capacidad).slice(0, 4)
        const q        = buscarAula.trim().toLowerCase()
        const renderOpcion = (au: typeof aulasCatalogo[number]) => {
          const ocupante  = ocupadas.get(au.codigo)
          const pequeña   = !cabe(au.capacidad)
          const actual    = au.codigo === aulaActual
          // Solo se bloquean las ocupadas; si el aforo es insuficiente se avisa pero se permite elegirla
          const bloqueada = !!ocupante
          return (
            <button
              key={au.codigo}
              className={`gh-aula-opt ${bloqueada ? 'gh-aula-opt-busy' : ''} ${!bloqueada && pequeña ? 'gh-aula-opt-small' : ''} ${actual ? 'gh-aula-opt-current' : ''}`}
              disabled={bloqueada}
              onClick={() => colocarConAula(slotKey, asig, au.codigo)}
              title={
                ocupante ? `Ocupada por ${ocupante.codigo} — ${ocupante.nombre}` :
                pequeña  ? `Aforo superado: ${au.capacidad} plazas para ${asig.alumnos} alumnos (faltan ${asig.alumnos - au.capacidad})` :
                au.nombre
              }
            >
              <span className="gh-aula-opt-code">{au.codigo}</span>
              <span className="gh-aula-opt-name">{au.nombre}</span>
              <span className="gh-aula-opt-meta">
                {ocupante ? <>Ocupada · {ocupante.codigo}</> :
                 pequeña  ? <><AlertTriangle size={10} /> <Users size={10} /> {au.capacidad}</> :
                            <><Users size={10} /> {au.capacidad}</>}
              </span>
            </button>
          )
        }
        const grupos   = agrupaciones
          .filter(g => !tabAgrup || g.id === tabAgrup)
          .map(g => ({
            ...g,
            salas: aulasCatalogo.filter(au =>
              au.agrupacion === g.id &&
              (!q || au.codigo.toLowerCase().includes(q) || au.nombre.toLowerCase().includes(q))),
          }))
          .filter(g => g.salas.length > 0)
        return (
          <div className="gh-overlay" onClick={() => setEligiendoAula(null)}>
            <div className="gh-aula-modal" onClick={e => e.stopPropagation()}>
              <div className="gh-aula-modal-header">
                <div>
                  <span className="gh-subject-code">{asig.codigo}</span>
                  <h3 className="gh-aula-modal-title">{asig.nombre}</h3>
                  <div className="gh-aula-modal-when">
                    {dia} · {franjaLabel} · <Users size={11} /> {asig.alumnos} alumnos
                    {asig.grados.length > 1 && <> ({asig.planes.map(p => `${p.grado} ${p.alumnos}`).join(' + ')})</>}
                  </div>
                </div>
                <button className="mock-icon-btn" onClick={() => setEligiendoAula(null)}><X size={15} /></button>
              </div>

              <div className="gh-aula-modal-body">
                <div className="gh-aula-modal-sub">
                  {aulaActual ? 'Cambiar aula' : 'Elige un aula'} · <strong>{validas.length}</strong> salas libres con capacidad suficiente
                </div>

                {!tabAgrup && !q && recomendadas.length > 0 && (
                  <div className="gh-aula-group gh-aula-group-reco">
                    <div className="gh-aula-group-title">Recomendadas</div>
                    <div className="gh-aula-grid">{recomendadas.map(renderOpcion)}</div>
                  </div>
                )}
                {validas.length === 0 && (
                  <div className="gh-aula-none">
                    <AlertTriangle size={13} /> No hay ninguna sala libre con capacidad para {asig.alumnos} alumnos en esta franja. Puedes elegir una igualmente, aunque se superará su aforo.
                  </div>
                )}
                <div className="gh-aula-tabs">
                  <button className={`gh-aula-tab ${!tabAgrup ? 'gh-aula-tab-active' : ''}`} onClick={() => setTabAgrup('')}>Todas</button>
                  {agrupaciones.map(g => (
                    <button
                      key={g.id}
                      className={`gh-aula-tab ${tabAgrup === g.id ? 'gh-aula-tab-active' : ''}`}
                      onClick={() => setTabAgrup(g.id)}
                    >
                      {g.nombre}
                    </button>
                  ))}
                </div>

                <div className="mock-search gh-aula-search">
                  <Search size={14} className="mock-search-icon" />
                  <input placeholder="Buscar sala..." value={buscarAula} onChange={e => setBuscarAula(e.target.value)} />
                </div>

                {grupos.map(g => (
                  <div key={g.id} className="gh-aula-group">
                    <div className="gh-aula-group-title">{g.nombre}</div>
                    <div className="gh-aula-grid">{g.salas.map(renderOpcion)}</div>
                  </div>
                ))}
                {grupos.length === 0 && <div className="gh-aula-empty">No hay salas que coincidan.</div>}
              </div>

              <div className="gh-aula-modal-footer">
                <button className="mock-btn mock-btn-outline" onClick={() => setEligiendoAula(null)}>Cancelar</button>
              </div>
            </div>
          </div>
        )
      })()}
    </div>
  )
}
