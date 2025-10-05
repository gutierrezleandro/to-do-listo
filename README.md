Una aplicación web moderna y responsive para gestionar tus tareas diarias, desarrollada con Node.js, Express, SQLite y JavaScript vanilla.

✨ Características Principales
🎯 Funcionalidades CRUD Completas
✅ Crear nuevas tareas con título, descripción y categoría

📖 Leer lista de tareas con filtros avanzados

✏️ Actualizar tareas existentes (editar, cambiar estado)

🗑️ Eliminar tareas con confirmación

🎨 Características Avanzadas
📱 Diseño completamente responsive (Mobile First)

🏷️ Sistema de categorías (General, Trabajo, Personal, Estudio, Hogar)

🔍 Filtros múltiples por categoría y estado

📊 Estadísticas en tiempo real (total y completadas)

🎭 Interfaz moderna con gradientes y animaciones

⚡ Operaciones en tiempo real sin recargar página

🚀 Tecnologías Utilizadas
Backend
Node.js - Entorno de ejecución

Express.js - Framework web

SQLite3 - Base de datos ligera

CORS - Habilitar peticiones cross-origin

Frontend
HTML5 - Estructura semántica

CSS3 - Estilos responsive y modernos

JavaScript Vanilla - Interactividad sin frameworks

Font Awesome - Iconografía

📦 Instalación y Configuración
Prerrequisitos
Node.js 18 o superior

npm (viene con Node.js)

Pasos de Instalación
Clonar o descargar el proyecto

bash
# Si tienes el código en una carpeta
cd to-do-listo
Configurar el Backend

bash
cd backend
npm install
Iniciar la aplicación

bash
# Modo desarrollo (con nodemon)
npm run dev

# O modo producción
npm start
Abrir en el navegador

text
http://localhost:3000
🗃️ Estructura del Proyecto
text
to-do-listo/
├── 📁 backend/
│   ├── 📄 server.js              # Servidor principal
│   ├── 📁 database/
│   │   └── 📄 database.js        # Configuración SQLite
│   ├── 📁 models/
│   │   └── 📄 taskModel.js       # Modelo de tareas
│   ├── 📁 controllers/
│   │   └── 📄 taskController.js  # Lógica de negocio
│   ├── 📁 routes/
│   │   └── 📄 taskRoutes.js      # Rutas API
│   └── 📄 package.json
├── 📁 frontend/
│   ├── 📄 index.html             # Página principal
│   ├── 📁 css/
│   │   └── 📄 style.css          # Estilos responsive
│   └── 📁 js/
│       └── 📄 app.js             # Lógica del frontend
└── 📄 README.md
🎮 Uso de la Aplicación
Agregar una Tarea
Completa el formulario en la sección "Nueva Tarea"

Ingresa un título (obligatorio)

Añade una descripción opcional

Selecciona una categoría

Haz clic en "Agregar Tarea"

Gestionar Tareas Existentes
📝 Editar: Haz clic en "Editar" para modificar cualquier campo

✅ Completar: Usa "Completar" para marcar como finalizada

🔄 Reabrir: En tareas completadas, usa "Reabrir" para volver a pendiente

🗑️ Eliminar: Elimina tareas con confirmación

Filtrar Tareas
Por Categoría: Selecciona una categoría específica o "Todas"

Por Estado: Filtra por "Pendientes", "Completadas" o "Todas"

🔌 API Endpoints
Método	Endpoint	Descripción
GET	/api/tasks	Obtener todas las tareas
GET	/api/tasks/:id	Obtener tarea por ID
GET	/api/tasks/category/:category	Filtrar por categoría
POST	/api/tasks	Crear nueva tarea
PUT	/api/tasks/:id	Actualizar tarea existente
DELETE	/api/tasks/:id	Eliminar tarea
Ejemplo de Tarea
json
{
  "id": 1,
  "title": "Reunión de equipo",
  "description": "Preparar presentación trimestral",
  "status": "pendiente",
  "category": "trabajo",
  "created_at": "2024-01-15 10:30:00"
}
🎨 Personalización
Agregar Nuevas Categorías
En frontend/index.html, agrega opciones al select:

html
<option value="nueva-categoria">Nueva Categoría</option>
Modificar Colores
En frontend/css/style.css, edita las variables CSS:

css
:root {
    --primary: #tu-color;
    --secondary: #tu-color;
    /* ... más variables */
}
🐛 Solución de Problemas
Error de CORS
Verifica que el backend esté ejecutándose en el puerto 3000

Confirma que cors esté instalado en el backend

Base de Datos no se Crea
Asegúrate de que la carpeta backend/database tenga permisos de escritura

Verifica que SQLite3 esté correctamente instalado

Problemas de Estilos
Limpia la caché del navegador (Ctrl+F5)

Verifica que todos los archivos CSS se carguen correctamente

📱 Compatibilidad
✅ Chrome 90+

✅ Firefox 88+

✅ Safari 14+

✅ Edge 90+

✅ Dispositivos móviles (iOS/Android)

🚀 Próximas Mejoras
Sincronización con cloud

Recordatorios por fecha

Exportación de tareas (PDF/Excel)

Modo oscuro

Búsqueda en tiempo real

Colaboración entre usuarios

👥 Contribución
¿Quieres contribuir? ¡Genial!

Haz fork del proyecto

Crea una rama para tu feature (git checkout -b feature/AmazingFeature)

Commit tus cambios (git commit -m 'Add some AmazingFeature')

Push a la rama (git push origin feature/AmazingFeature)

Abre un Pull Request

📄 Licencia
Este proyecto está bajo la Licencia MIT - ver el archivo LICENSE para detalles.

🤝 Soporte
Si encuentras algún problema o tienes sugerencias:

Revisa la sección de "Solución de Problemas"

Abre un issue en el repositorio

Contacta al equipo de desarrollo