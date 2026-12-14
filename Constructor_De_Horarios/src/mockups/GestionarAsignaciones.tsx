import { useState } from 'react'
import { Search, Pencil, X, CheckCircle2, Clock, Info } from 'lucide-react'
import Navbar from './Navbar'
import './shared.css'
import './ListPage.css'
import './GestionarAsignaciones.css'
import {
  asignaturas as asignaciones, gradosList, profesoresList,
  type Asignatura as Asignacion,
} from './asignaturasData'
import GradoChip from './GradoChip'

type Estado = 'asignada' | 'pendiente'

function getEstado(a: Asignacion): Estado {
  return a.profesor ? 'asignada' : 'pendiente'
}

export default function GestionarAsignaciones() {
  const [datos,          setDatos]          = useState<Asignacion[]>(asignaciones)
  const [search,         setSearch]         = useState('')
  const [filterGrado,    setFilterGrado]    = useState('')
  const [filterEstado,   setFilterEstado]   = useState('')
  const [filterProfesor, setFilterProfesor] = useState('')
  const [filterAsig,     setFilterAsig]     = useState('')
  const [editando,       setEditando]       = useState<Asignacion | null>(null)
  const [formProf,       setFormProf]       = useState('')

  const anyFilter = filterGrado || filterEstado || filterProfesor || filterAsig

  const clearFilters = () => {
    setFilterGrado(''); setFilterEstado(''); setFilterProfesor(''); setFilterAsig('')
  }

  const filtradas = datos.filter(a => {
    if (filterGrado    && !a.planes.some(p => p.grado === filterGrado)) return false
    if (filterEstado   && getEstado(a) !== filterEstado)          return false
    if (filterProfesor && a.profesor !== filterProfesor)          return false
    if (filterAsig     && a.codigo   !== filterAsig)              return false
    if (search && ![a.codigo, a.nombre, a.profesor]
      .some(v => v.toLowerCase().includes(search.toLowerCase()))) return false
    return true
  })

  const totales    = datos.length
  const asignadas  = datos.filter(a => getEstado(a) === 'asignada').length
  const pendientes = datos.filter(a => getEstado(a) === 'pendiente').length

  const openEdit = (a: Asignacion) => {
    setEditando(a)
    setFormProf(a.profesor)
  }

  // Mockup: además del estado local, se actualiza el dato compartido para que
  // Generar Horario vea el cambio al navegar (simula la persistencia del Modelo).
  const setProfesor = (codigo: string, profesor: string) => {
    const original = asignaciones.find(a => a.codigo === codigo)
    if (original) original.profesor = profesor
    setDatos(prev => prev.map(a => a.codigo === codigo ? { ...a, profesor } : a))
  }

  const saveEdit = () => {
    if (!editando) return
    setProfesor(editando.codigo, formProf)
    setEditando(null)
  }

  const clearAsignacion = (codigo: string) => setProfesor(codigo, '')

  return (
    <div className="mock-page ga-page">
      <Navbar />
      <div className="ga-layout">

        {/* ── Zona fija ── */}
        <div className="ga-sticky">
          <div className="ga-header">
            <h1 className="ga-title">Gestionar Asignaciones</h1>
            <div className="ga-stats">
              <div className="ga-stat ga-stat-ok">
                <CheckCircle2 size={15} />
                <span>{asignadas} con profesor</span>
              </div>
              <div className="ga-stat ga-stat-pend">
                <Clock size={15} />
                <span>{pendientes} sin profesor</span>
              </div>
              <span className="ga-stat-total">{totales} asignaturas</span>
            </div>
          </div>

          <div className="ga-info">
            <Info size={14} />
            <span>Aquí se asigna el profesor de cada asignatura. Solo las asignaturas con profesor se pueden colocar en <strong>Generar Horario</strong>, donde se elige el aula según su disponibilidad y capacidad. Grado relleno = obligatoria (OB), con contorno = optativa (OP).</span>
          </div>

          <div className="ga-filters">
            <select className="mock-input mock-select ga-filter-select" value={filterGrado} onChange={e => setFilterGrado(e.target.value)}>
              <option value="">Todos los grados</option>
              {gradosList.map(g => <option key={g.codigo} value={g.codigo}>{g.codigo} — {g.nombre.replace('Grado en ', '')}</option>)}
            </select>
            <select className="mock-input mock-select ga-filter-select" value={filterAsig} onChange={e => setFilterAsig(e.target.value)}>
              <option value="">Todas las asignaturas</option>
              {datos.map(a => <option key={a.codigo} value={a.codigo}>{a.codigo} — {a.nombre}</option>)}
            </select>
            <select className="mock-input mock-select ga-filter-select" value={filterProfesor} onChange={e => setFilterProfesor(e.target.value)}>
              <option value="">Todos los profesores</option>
              {profesoresList.map(p => <option key={p} value={p}>{p}</option>)}
            </select>
            <select className="mock-input mock-select ga-filter-select" value={filterEstado} onChange={e => setFilterEstado(e.target.value)}>
              <option value="">Todos los estados</option>
              <option value="asignada">Con profesor</option>
              <option value="pendiente">Sin profesor</option>
            </select>
            {anyFilter && (
              <button className="mock-btn mock-btn-outline ga-clear-btn" onClick={clearFilters}>
                Limpiar filtros
              </button>
            )}
          </div>

          <div className="mock-search">
            <Search size={14} className="mock-search-icon" />
            <input
              placeholder="Buscar asignatura o profesor..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* ── Zona scrollable ── */}
        <div className="ga-body">
          <div className="mock-card ga-table-card">
            <table className="mock-table">
              <thead>
                <tr>
                  <th>Asignatura</th>
                  <th>Grados</th>
                  <th>Profesor</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {filtradas.map(a => {
                  const estado = getEstado(a)
                  return (
                    <tr key={a.codigo}>
                      <td>
                        <div className="ga-asig-cell">
                          <span className="ga-codigo">{a.codigo}</span>
                          <span className="ga-nombre">{a.nombre}</span>
                          <span className="ga-año-sem">{a.creditos} ECTS · {a.planes.reduce((s, p) => s + p.alumnos, 0)} alumnos</span>
                        </div>
                      </td>
                      <td>
                        <div className="ga-grado-chips">
                          {a.planes.map(p => <GradoChip key={p.grado} plan={p} className="ga-grado-chip" />)}
                        </div>
                      </td>
                      <td className={!a.profesor ? 'ga-empty-cell' : ''}>
                        {a.profesor || <span className="ga-sin-asignar">Sin asignar</span>}
                      </td>
                      <td>
                        <span className={`ga-estado ga-estado-${estado}`}>
                          {estado === 'asignada'  && <><CheckCircle2 size={12} /> Asignada</>}
                          {estado === 'pendiente' && <><Clock        size={12} /> Pendiente</>}
                        </span>
                      </td>
                      <td>
                        <div className="lp-actions">
                          <button className="mock-icon-btn" title="Asignar profesor" onClick={() => openEdit(a)}>
                            <Pencil size={13} />
                          </button>
                          {estado === 'asignada' && (
                            <button className="mock-icon-btn lp-delete" title="Quitar profesor" onClick={() => clearAsignacion(a.codigo)}>
                              <X size={13} />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  )
                })}
                {filtradas.length === 0 && (
                  <tr>
                    <td colSpan={5} className="ga-no-results">No se encontraron asignaturas.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>

      {/* Modal de edición */}
      {editando && (
        <div className="ga-overlay" onClick={() => setEditando(null)}>
          <div className="ga-modal" onClick={e => e.stopPropagation()}>
            <div className="ga-modal-header">
              <div>
                <span className="ga-codigo">{editando.codigo}</span>
                <h2 className="ga-modal-title">{editando.nombre}</h2>
              </div>
              <button className="mock-icon-btn" onClick={() => setEditando(null)}><X size={15} /></button>
            </div>
            <div className="ga-modal-body">
              <div className="mock-field">
                <label className="mock-label">Profesor</label>
                <select className="mock-input mock-select" value={formProf} onChange={e => setFormProf(e.target.value)}>
                  <option value="">Sin asignar</option>
                  {profesoresList.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>
            </div>
            <div className="ga-modal-footer">
              <button className="mock-btn mock-btn-outline" onClick={() => setEditando(null)}>Cancelar</button>
              <button className="mock-btn mock-btn-primary" onClick={saveEdit}>Guardar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
