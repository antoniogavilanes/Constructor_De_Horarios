// Profesores de ejemplo compartidos por todas las pantallas del mockup.

export interface Profesor {
  dni: string
  nombre: string
  apellidos: string
  telefono: string
  correo: string
}

export const profesores: Profesor[] = [
  { dni: '12345678A', nombre: 'Juan',   apellidos: 'García López',     telefono: '600123456', correo: 'juan.garcia@uneat.es'     },
  { dni: '87654321B', nombre: 'María',  apellidos: 'López Martínez',   telefono: '600654321', correo: 'maria.lopez@uneat.es'     },
  { dni: '11223344C', nombre: 'Carlos', apellidos: 'Rodríguez Pérez',  telefono: '600112233', correo: 'carlos.rodriguez@uneat.es' },
  { dni: '55667788D', nombre: 'Ana',    apellidos: 'Martínez Sanz',    telefono: '600556677', correo: 'ana.martinez@uneat.es'    },
  { dni: '22334455E', nombre: 'Laura',  apellidos: 'Fernández Ruiz',   telefono: '600223344', correo: 'laura.fernandez@uneat.es' },
  { dni: '33445566F', nombre: 'Pedro',  apellidos: 'Sánchez Gil',      telefono: '600334455', correo: 'pedro.sanchez@uneat.es'   },
  { dni: '44556677G', nombre: 'Lucía',  apellidos: 'Gómez Torres',     telefono: '600445566', correo: 'lucia.gomez@uneat.es'     },
  { dni: '66778899H', nombre: 'Javier', apellidos: 'Díaz Moreno',      telefono: '600667788', correo: 'javier.diaz@uneat.es'     },
  { dni: '77889900J', nombre: 'Elena',  apellidos: 'Navarro Castro',   telefono: '600778899', correo: 'elena.navarro@uneat.es'   },
  { dni: '88990011K', nombre: 'Sergio', apellidos: 'Romero Ortiz',     telefono: '600889900', correo: 'sergio.romero@uneat.es'   },
  { dni: '99001122L', nombre: 'Marta',  apellidos: 'Ruiz Herrera',     telefono: '600990011', correo: 'marta.ruiz@uneat.es'      },
  { dni: '10203040M', nombre: 'David',  apellidos: 'Castillo Vega',    telefono: '600102030', correo: 'david.castillo@uneat.es'  },
]

// Nombre corto usado en asignaturas y horarios: "Juan García"
export const nombreCorto = (p: Profesor) => `${p.nombre} ${p.apellidos.split(' ')[0]}`
