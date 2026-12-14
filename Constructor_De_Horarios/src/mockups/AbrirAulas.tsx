import { useState } from 'react'
import { Search, Plus, Pencil, Trash2 } from 'lucide-react'
import Navbar from './Navbar'
import FormModal from './FormModal'
import './shared.css'
import './AbrirAulas.css'
import { aulas, agrupaciones as pisos, type Aula } from './aulasData'

const fields = [
  { key: 'codigo',    label: 'Código',    placeholder: 'Ej: 1.9' },
  { key: 'nombre',    label: 'Nombre',    placeholder: 'Ej: Aula 1.9' },
  { key: 'capacidad', label: 'Capacidad', placeholder: 'Ej: 40', type: 'number' as const },
]

const ROW_MIN = 4

export default function AbrirAulas() {
  const [search,     setSearch]     = useState('')
  const [filterPiso, setFilterPiso] = useState('')
  const [showForm,   setShowForm]   = useState(false)

  const pisosToShow = filterPiso
    ? pisos.filter(p => p.id === filterPiso)
    : pisos

  const matches = (a: Aula) => {
    if (search && ![a.codigo, a.nombre].some(v => v.toLowerCase().includes(search.toLowerCase()))) return false
    return true
  }

  return (
    <div className="mock-page">
      <Navbar />
      <div className="au-content">

        <div className="au-header">
          <h1 className="au-title">Aulas</h1>
          <button className="mock-btn mock-btn-primary" onClick={() => setShowForm(true)}>
            <Plus size={14} /> Nueva Aula
          </button>
        </div>

        {/* Filtro por piso */}
        <div className="au-filters">
          <select
            className="mock-input mock-select au-filter-select"
            value={filterPiso}
            onChange={e => setFilterPiso(e.target.value)}
          >
            <option value="">Todas las agrupaciones</option>
            {pisos.map(p => <option key={p.id} value={p.id}>{p.nombre}</option>)}
          </select>
          {filterPiso && (
            <button className="mock-btn mock-btn-outline au-clear-btn" onClick={() => setFilterPiso('')}>
              Limpiar filtro
            </button>
          )}
        </div>

        {/* Buscador */}
        <div className="mock-search">
          <Search size={14} className="mock-search-icon" />
          <input
            placeholder="Buscar aula..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        {/* Grid por pisos */}
        <div className={`au-grid ${filterPiso ? 'au-grid-single' : ''}`}>
          {pisosToShow.map(p => {
            const filas = aulas.filter(a => a.agrupacion === p.id && matches(a))
            if (filas.length === 0) return null
            return (
              <div key={p.id} className="au-section">
                <div className="au-section-header">
                  <span className="au-piso-badge">{p.nombre}</span>
                  <span className="au-piso-count">{filas.length} sala{filas.length !== 1 ? 's' : ''}</span>
                </div>
                <div className="mock-card">
                  <div className="au-table-wrap">
                    <table className="mock-table">
                      <thead>
                        <tr>
                          <th>Código</th>
                          <th>Nombre</th>
                          <th>Capacidad</th>
                          <th>Acciones</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filas.map(a => (
                          <tr key={a.codigo}>
                            <td><span className="au-codigo">{a.codigo}</span></td>
                            <td>{a.nombre}</td>
                            <td>{a.capacidad} pers.</td>
                            <td>
                              <div className="lp-actions">
                                <button className="mock-icon-btn" onClick={() => setShowForm(true)} title="Editar"><Pencil size={13} /></button>
                                <button className="mock-icon-btn lp-delete" title="Eliminar"><Trash2 size={13} /></button>
                              </div>
                            </td>
                          </tr>
                        ))}
                        {Array.from({ length: Math.max(0, ROW_MIN - filas.length) }).map((_, i) => (
                          <tr key={`empty-${i}`} className="au-row-empty">
                            <td></td><td></td><td></td><td></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

      </div>

      {showForm && (
        <FormModal
          title="Nueva Aula"
          fields={fields}
          onCancel={() => setShowForm(false)}
          onSave={() => setShowForm(false)}
        />
      )}
    </div>
  )
}
