# Conexión con Backend Spring Boot

Este proyecto está configurado para conectarse con un backend en Java Spring Boot que corre en Tomcat en el puerto 8080.

## Configuración

### Proxy de Vite

El proxy está configurado en `vite.config.js` para redirigir todas las peticiones que comienzan con `/api` al backend en `http://localhost:8080`.

```javascript
server: {
  proxy: {
    '/api': {
      target: 'http://localhost:8080',
      changeOrigin: true,
      secure: false,
      rewrite: (path) => path.replace(/^\/api/, ''),
    },
  },
}
```

**Cómo funciona:**
- En desarrollo: Las peticiones a `/api/*` se redirigen automáticamente a `http://localhost:8080/*`
- En producción: Se usa la URL completa configurada en `api.config.js`

### Ejemplo de uso

**En desarrollo:**
```javascript
// Esta petición:
apiService.get('/api/cars')

// Se convierte en:
// http://localhost:8080/cars
```

## Estructura de Servicios

### 1. Configuración (`src/config/api.config.js`)

Define la URL base y configuración por defecto para las peticiones HTTP.

### 2. Servicio Base (`src/services/api.service.js`)

Servicio principal que proporciona métodos para realizar peticiones HTTP:
- `get(endpoint, params, options)` - GET request
- `post(endpoint, data, options)` - POST request
- `put(endpoint, data, options)` - PUT request
- `patch(endpoint, data, options)` - PATCH request
- `delete(endpoint, options)` - DELETE request

### 3. Servicios Específicos

Crea servicios específicos en `src/services/` para cada entidad o funcionalidad.

Ejemplo: `src/services/car.service.js`
```javascript
import apiService from './api.service.js'

export const getCars = async () => {
  return await apiService.get('/cars')
}

export const getCarById = async (id) => {
  return await apiService.get(`/cars/${id}`)
}

export const createCar = async (carData) => {
  return await apiService.post('/cars', carData)
}
```

## Uso en Componentes

```javascript
import { useState, useEffect } from 'react'
import apiService from './services/api.service.js'
// o importar servicios específicos
import { getCars } from './services/car.service.js'

function MyComponent() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        // Opción 1: Usar apiService directamente
        const response = await apiService.get('/cars')
        
        // Opción 2: Usar servicio específico
        // const response = await getCars()
        
        setData(response)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  if (loading) return <div>Cargando...</div>
  if (error) return <div>Error: {error}</div>
  
  return <div>{/* Renderizar datos */}</div>
}
```

## Manejo de Errores

El servicio maneja automáticamente errores HTTP y los lanza con la siguiente estructura:

```javascript
{
  status: 404,
  statusText: 'Not Found',
  data: { message: 'Recurso no encontrado' },
  message: 'Error 404: Not Found'
}
```

Ejemplo de manejo:
```javascript
try {
  const data = await apiService.get('/cars/123')
} catch (error) {
  if (error.status === 404) {
    console.log('Recurso no encontrado')
  } else if (error.status === 500) {
    console.log('Error del servidor')
  } else {
    console.log('Error:', error.message)
  }
}
```

## Configuración del Backend Spring Boot

Asegúrate de que tu backend Spring Boot tenga configurado CORS para permitir peticiones desde el frontend:

```java
@CrossOrigin(origins = "http://localhost:5173") // Puerto por defecto de Vite
@RestController
public class CarController {
    // ...
}
```

O configuración global:

```java
@Configuration
public class CorsConfig {
    @Bean
    public WebMvcConfigurer corsConfigurer() {
        return new WebMvcConfigurer() {
            @Override
            public void addCorsMappings(CorsRegistry registry) {
                registry.addMapping("/**")
                    .allowedOrigins("http://localhost:5173")
                    .allowedMethods("GET", "POST", "PUT", "DELETE", "PATCH")
                    .allowedHeaders("*");
            }
        };
    }
}
```

## Endpoints de Ejemplo

El componente `App.jsx` incluye un ejemplo que intenta conectarse a `/actuator/health` (endpoint de Spring Boot Actuator). Ajusta este endpoint según los endpoints disponibles en tu backend.

## Notas

- En desarrollo, Vite corre en el puerto 5173 por defecto
- El proxy solo funciona en modo desarrollo (`npm run dev`)
- En producción, asegúrate de actualizar `API_BASE_URL` en `api.config.js`

