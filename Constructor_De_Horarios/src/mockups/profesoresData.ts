// Profesores de ejemplo compartidos por todas las pantallas del mockup.

export interface Profesor {
  dni: string
  nombre: string
  apellidos: string
  telefono: string
  correo: string
}

export const profesores: Profesor[] = [
  // Informática
  { dni: '12345678A', nombre: 'Tony',      apellidos: 'Stark',      telefono: '600123456', correo: 'tony.stark@uneat.es'          },
  { dni: '11223344C', nombre: 'Sheldon',   apellidos: 'Cooper',     telefono: '600112233', correo: 'sheldon.cooper@uneat.es'      },
  { dni: '66778899H', nombre: 'Elliot',    apellidos: 'Alderson',   telefono: '600667788', correo: 'elliot.alderson@uneat.es'     },
  { dni: '77889900J', nombre: 'Lisa',      apellidos: 'Simpson',    telefono: '600778899', correo: 'lisa.simpson@uneat.es'        },
  { dni: '20304050N', nombre: 'Neo',       apellidos: 'Anderson',   telefono: '600203040', correo: 'neo.anderson@uneat.es'        },
  { dni: '30405060P', nombre: 'Ada',       apellidos: 'Wong',       telefono: '600304050', correo: 'ada.wong@uneat.es'            },
  { dni: '40506070Q', nombre: 'Light',     apellidos: 'Yagami',     telefono: '600405060', correo: 'light.yagami@uneat.es'        },
  // Actividad Física y Deporte
  { dni: '33445566F', nombre: 'Pedro',     apellidos: 'Sánchez',    telefono: '600334455', correo: 'pedro.sanchez@uneat.es'       },
  { dni: '88990011K', nombre: 'Oliver',    apellidos: 'Atom',       telefono: '600889900', correo: 'oliver.atom@uneat.es'         },
  { dni: '55667788D', nombre: 'Lara',      apellidos: 'Croft',      telefono: '600556677', correo: 'lara.croft@uneat.es'          },
  { dni: '44556677G', nombre: 'Chun',      apellidos: 'Li',         telefono: '600445566', correo: 'chun.li@uneat.es'             },
  { dni: '50607080R', nombre: 'Rocky',     apellidos: 'Balboa',     telefono: '600506070', correo: 'rocky.balboa@uneat.es'        },
  { dni: '60708090S', nombre: 'Son',       apellidos: 'Goku',       telefono: '600607080', correo: 'son.goku@uneat.es'            },
  { dni: '70809010T', nombre: 'Ash',       apellidos: 'Ketchum',    telefono: '600708090', correo: 'ash.ketchum@uneat.es'         },
  // Psicología
  { dni: '22334455E', nombre: 'Gregory',   apellidos: 'House',      telefono: '600223344', correo: 'gregory.house@uneat.es'       },
  { dni: '80901020V', nombre: 'Dexter',    apellidos: 'Morgan',     telefono: '600809010', correo: 'dexter.morgan@uneat.es'       },
  { dni: '90102030W', nombre: 'Hannibal',  apellidos: 'Lecter',     telefono: '600901020', correo: 'hannibal.lecter@uneat.es'     },
  { dni: '11213141X', nombre: 'Charles',   apellidos: 'Xavier',     telefono: '600112131', correo: 'charles.xavier@uneat.es'      },
  // Ciencia y Tecnología de los Alimentos
  { dni: '10203040M', nombre: 'Walter',    apellidos: 'White',      telefono: '600102030', correo: 'walter.white@uneat.es'        },
  { dni: '21314151Y', nombre: 'Jesse',     apellidos: 'Pinkman',    telefono: '600213141', correo: 'jesse.pinkman@uneat.es'       },
  { dni: '31415161Z', nombre: 'Homer',     apellidos: 'Simpson',    telefono: '600314151', correo: 'homer.simpson@uneat.es'       },
  { dni: '41516171A', nombre: 'Sanji',     apellidos: 'Vinsmoke',   telefono: '600415161', correo: 'sanji.vinsmoke@uneat.es'      },
  // Administración y Dirección de Empresas
  { dni: '87654321B', nombre: 'Michael',   apellidos: 'Scott',      telefono: '600654321', correo: 'michael.scott@uneat.es'       },
  { dni: '99001122L', nombre: 'Bruce',     apellidos: 'Wayne',      telefono: '600990011', correo: 'bruce.wayne@uneat.es'         },
  { dni: '51617181B', nombre: 'Montgomery', apellidos: 'Burns',     telefono: '600516171', correo: 'montgomery.burns@uneat.es'    },
  { dni: '61718191C', nombre: 'Daenerys',  apellidos: 'Targaryen',  telefono: '600617181', correo: 'daenerys.targaryen@uneat.es'  },
  { dni: '71819101D', nombre: 'Tyrion',    apellidos: 'Lannister',  telefono: '600718191', correo: 'tyrion.lannister@uneat.es'    },
]

// Nombre corto usado en asignaturas y horarios: "Tony Stark"
export const nombreCorto = (p: Profesor) => `${p.nombre} ${p.apellidos.split(' ')[0]}`
