import { gradoColors, caracterLabel, type PlanGrado } from './asignaturasData'

interface Props {
  plan: PlanGrado
  className: string   // clase de tamaño de cada pantalla (ga-grado-chip, gh-grado-chip...)
}

// Chip de grado: relleno = Obligatoria (OB), contorno = Optativa (OP)
export default function GradoChip({ plan, className }: Props) {
  const color = gradoColors[plan.grado]
  const style = plan.caracter === 'OB'
    ? { background: color }
    : { background: '#fff', color, boxShadow: `inset 0 0 0 1.5px ${color}` }
  return (
    <span
      className={className}
      style={style}
      title={`${plan.grado} · ${caracterLabel[plan.caracter]} · ${plan.año}º curso · Sem ${plan.semestre} · ${plan.alumnos} alumnos`}
    >
      {plan.grado}
    </span>
  )
}

// Etiqueta OB / OP
export function CaracterBadge({ caracter }: { caracter: PlanGrado['caracter'] }) {
  return (
    <span className={`caracter-badge caracter-${caracter.toLowerCase()}`} title={caracterLabel[caracter]}>
      {caracter}
    </span>
  )
}
