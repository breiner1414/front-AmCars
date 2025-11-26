import apiService from './api.service.js'

/**
 * Servicio de ejemplo para demostrar cómo usar el apiService
 * Reemplaza este servicio con tus propios servicios según las necesidades del proyecto
 */

/**
 * Ejemplo: Obtener todos los recursos
 * @returns {Promise} Lista de recursos
 */
export const getAllResources = async () => {
  try {
    const data = await apiService.get('/example')
    return data
  } catch (error) {
    console.error('Error al obtener recursos:', error)
    throw error
  }
}

/**
 * Ejemplo: Obtener un recurso por ID
 * @param {number|string} id - ID del recurso
 * @returns {Promise} Recurso encontrado
 */
export const getResourceById = async (id) => {
  try {
    const data = await apiService.get(`/example/${id}`)
    return data
  } catch (error) {
    console.error(`Error al obtener recurso con ID ${id}:`, error)
    throw error
  }
}

/**
 * Ejemplo: Crear un nuevo recurso
 * @param {Object} resourceData - Datos del recurso a crear
 * @returns {Promise} Recurso creado
 */
export const createResource = async (resourceData) => {
  try {
    const data = await apiService.post('/example', resourceData)
    return data
  } catch (error) {
    console.error('Error al crear recurso:', error)
    throw error
  }
}

/**
 * Ejemplo: Actualizar un recurso
 * @param {number|string} id - ID del recurso
 * @param {Object} resourceData - Datos actualizados
 * @returns {Promise} Recurso actualizado
 */
export const updateResource = async (id, resourceData) => {
  try {
    const data = await apiService.put(`/example/${id}`, resourceData)
    return data
  } catch (error) {
    console.error(`Error al actualizar recurso con ID ${id}:`, error)
    throw error
  }
}

/**
 * Ejemplo: Eliminar un recurso
 * @param {number|string} id - ID del recurso
 * @returns {Promise}
 */
export const deleteResource = async (id) => {
  try {
    const data = await apiService.delete(`/example/${id}`)
    return data
  } catch (error) {
    console.error(`Error al eliminar recurso con ID ${id}:`, error)
    throw error
  }
}

