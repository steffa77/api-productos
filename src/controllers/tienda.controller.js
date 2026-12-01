// Este archivo contiene la lógica de la aplicación
// 5 procedimientos: Buscar, listarm, registrar, actualizar, eliminar

// PASO 1: Importar la conexión a la base de datos
const { pool } = require('../config/database')

// Campos comunes de la tabla tiendas
const CAMPOS = 'id, ciudad, direccion, telefono, responsable, apertura, cierre'

// PASO 2: Validar los campos para crear y actualizar
const validarCampos = ({ciudad, direccion, telefono, responsable, apertura, cierre} = {}) => {
    const errores = []
    if (!ciudad || ciudad.trim() === '') errores.push('La ciudad es obligatoria')
    if (!direccion || direccion.trim() === '') errores.push('La dirección es necesaria')
    if (!telefono || telefono.trim() === '') errores.push('El teléfono es obligatorio')
    if (!responsable || responsable.trim() === '') errores.push('El responsable es obligatorio')
    if (!apertura) errores.push('La hora de apertura es necesaria')
    if (!cierre) errores.push('La hora de cierre es necesaria')

    //Es posible tener más de un error
    return errores
}