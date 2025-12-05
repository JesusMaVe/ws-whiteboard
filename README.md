# Whiteboard Colaborativo

Aplicación web de whiteboard colaborativo en tiempo real construida con ASP.NET Core 8.0, SignalR, TypeScript y Fabric.js.

## Características Actuales

### Colaboración en Tiempo Real
- **Multi-usuario**: Múltiples usuarios pueden dibujar simultáneamente en el mismo whiteboard
- **Sincronización instantánea**: Los trazos se sincronizan en tiempo real usando WebSockets (SignalR)
- **Estado compartido**: Los nuevos usuarios reciben automáticamente el estado completo del whiteboard al conectarse

### Herramientas de Dibujo
- **Dibujo libre**: Herramienta de lápiz para dibujar a mano alzada
- **Selector de color**: Paleta de colores completa para personalizar trazos
- **Control de grosor**: Ajuste del grosor de línea (1-20 píxeles)
- **Borrador inteligente**: Elimina trazos individuales con un click
  - Modo toggle: Alterna entre lápiz y borrador
  - Eliminación selectiva: Solo elimina el trazo específico clickeado
  - Sincronización: Las eliminaciones se propagan a todos los usuarios
- **Limpiar todo**: Botón para limpiar completamente el canvas (con confirmación)

### Persistencia
- **Almacenamiento en memoria**: Los dibujos persisten durante la sesión del servidor
- **Recuperación automática**: Los usuarios que se reconectan reciben el estado actual

### UI/UX
- **Interfaz minimalista**: Barra de herramientas limpia y funcional
- **Canvas responsivo**: Se adapta al tamaño de la ventana
- **Feedback visual**: El botón de borrador cambia de color cuando está activo

## Tecnologías Utilizadas

### Backend
- **ASP.NET Core 8.0**: Framework web
- **SignalR**: Comunicación en tiempo real vía WebSockets
- **Razor Pages**: Rendering del lado del servidor

### Frontend
- **TypeScript**: Lenguaje tipado para JavaScript
- **Webpack**: Module bundler y build system
- **Fabric.js**: Biblioteca para manipulación de canvas HTML5
- **SignalR Client**: Cliente JavaScript para SignalR

## Estructura del Proyecto

```
WhiteBoard/
├── Hubs/
│   └── WhiteboardHub.cs          # Hub de SignalR para comunicación en tiempo real
├── Models/
│   └── DrawingStroke.cs          # Modelo de datos para trazos
├── Services/
│   └── DrawingStorageService.cs  # Servicio de almacenamiento en memoria
├── Pages/
│   └── Index.cshtml              # Vista principal del whiteboard
├── wwwroot/
│   ├── src/                      # Código fuente TypeScript
│   │   ├── index.ts              # Entry point
│   │   ├── whiteboard.ts         # Lógica del whiteboard
│   │   ├── signalr-client.ts     # Cliente SignalR
│   │   └── types.ts              # Definiciones de tipos
│   └── dist/                     # JavaScript compilado
├── Program.cs                    # Configuración de la aplicación
├── package.json                  # Dependencias npm
├── tsconfig.json                 # Configuración TypeScript
└── webpack.config.js             # Configuración Webpack
```

## Instalación y Ejecución

### Prerrequisitos
- .NET 8.0 SDK
- Node.js (v18 o superior)
- npm o yarn

### Pasos de Instalación

1. **Clonar el repositorio**
```bash
git clone <repository-url>
cd WhiteBoard
```

2. **Instalar dependencias de npm**
```bash
npm install
```

3. **Compilar el frontend**
```bash
npm run build
```

4. **Ejecutar la aplicación**
```bash
dotnet run
```

5. **Abrir en el navegador**
```
https://localhost:5001
```

### Modo Desarrollo

Para desarrollo frontend con auto-recompilación:
```bash
npm run dev
```

En otra terminal, ejecutar el servidor:
```bash
dotnet run
```

## Uso

### Dibujar
1. Selecciona un color usando el selector de color
2. Ajusta el grosor con el slider
3. Haz click y arrastra en el canvas para dibujar

### Borrar Trazos Individuales
1. Click en el botón "Borrador"
2. El botón cambiará a verde y dirá "Lápiz"
3. Click en cualquier trazo para eliminarlo
4. Click nuevamente en "Lápiz" para volver a dibujar

### Limpiar Todo
1. Click en el botón "Limpiar Todo"
2. Confirma la acción (esto afectará a todos los usuarios)

## Features a Futuro

### Autenticación y Usuarios
- [ ] Sistema de login/registro
- [ ] Perfiles de usuario con avatares
- [ ] Mostrar cursores de otros usuarios en tiempo real
- [ ] Lista de usuarios conectados actualmente
- [ ] Colores únicos por usuario para identificar quién dibuja qué

### Herramientas de Dibujo Avanzadas
- [ ] Formas geométricas (círculos, rectángulos, líneas, triángulos)
- [ ] Herramienta de texto
- [ ] Selector de fuentes y tamaños
- [ ] Relleno de color para formas cerradas
- [ ] Herramienta de selección y movimiento de objetos
- [ ] Copiar/pegar elementos
- [ ] Agrupar/desagrupar objetos

### Historial y Edición
- [ ] Deshacer (Undo) y Rehacer (Redo)
- [ ] Historial de cambios con timeline
- [ ] Versionado de documentos
- [ ] Guardar puntos de restauración

### Navegación del Canvas
- [ ] Zoom in/out
- [ ] Pan (desplazamiento del canvas)
- [ ] Minimap para navegación rápida
- [ ] Ajustar canvas al contenido

### Capas
- [ ] Sistema de capas (layers)
- [ ] Reordenar capas
- [ ] Bloquear/desbloquear capas
- [ ] Opacidad por capa

### Salas y Colaboración
- [ ] Múltiples salas/whiteboards
- [ ] URLs únicas por whiteboard
- [ ] Sistema de permisos (propietario, editor, visualizador)
- [ ] Invitaciones por email o enlace
- [ ] Whiteboard privados vs públicos
- [ ] Límite de usuarios por sala

### Persistencia y Exportación
- [ ] Guardar en base de datos (SQL Server, PostgreSQL, MongoDB)
- [ ] Exportar como PNG/JPG
- [ ] Exportar como PDF
- [ ] Exportar como SVG
- [ ] Importar imágenes al canvas
- [ ] Auto-guardado periódico

### Comunicación
- [ ] Chat en tiempo real
- [ ] Comentarios en áreas específicas del canvas
- [ ] Notificaciones de actividad
- [ ] @menciones a usuarios

### UI/UX Mejoradas
- [ ] Temas (claro/oscuro)
- [ ] Atajos de teclado
- [ ] Gestos táctiles para móviles
- [ ] Modo pantalla completa
- [ ] Toolbar personalizable
- [ ] Templates predefinidos

### Rendimiento y Optimización
- [ ] Carga diferida de trazos (lazy loading)
- [ ] Compresión de datos en tránsito
- [ ] Optimización de bundle size
- [ ] Service Workers para modo offline
- [ ] PWA (Progressive Web App)

### Integraciones
- [ ] Integración con Google Drive
- [ ] Integración con Dropbox
- [ ] Integración con Microsoft OneDrive
- [ ] Webhooks para eventos
- [ ] API REST para integraciones externas

### Seguridad
- [ ] Rate limiting
- [ ] Validación de datos robusta
- [ ] Sanitización de inputs
- [ ] HTTPS obligatorio
- [ ] Protección contra XSS/CSRF

### Analytics
- [ ] Estadísticas de uso
- [ ] Métricas de rendimiento
- [ ] Dashboard de administración
- [ ] Logs de actividad

### Accesibilidad
- [ ] Soporte para lectores de pantalla
- [ ] Navegación por teclado completa
- [ ] Alto contraste
- [ ] Cumplimiento WCAG 2.1

## Arquitectura

### Flujo de Datos

1. **Dibujo Local**:
   - Usuario dibuja en canvas → Fabric.js captura eventos
   - Se genera un stroke con ID único
   - Stroke se envía via SignalR al hub

2. **Sincronización**:
   - Hub recibe stroke y lo guarda en memoria
   - Hub hace broadcast a todos los demás clientes conectados
   - Clientes reciben stroke y lo renderizan en sus canvas

3. **Conexión Nueva**:
   - Usuario se conecta al hub
   - Hub envía automáticamente todos los strokes existentes
   - Cliente renderiza el estado completo del whiteboard

### Consideraciones de Escalabilidad

**Actual (MVP)**:
- Almacenamiento en memoria (una sola instancia)
- Un solo "room" global
- Sin límite de usuarios

**Futuro**:
- Redis para almacenamiento distribuido
- Múltiples instancias del servidor con balanceo de carga
- Particionamiento por salas
- Límites de usuarios y rate limiting

## Contribución

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## Licencia

Este proyecto es un MVP educativo y de demostración.

## Contacto

Para preguntas o sugerencias, por favor abre un issue en el repositorio.

---

**Nota**: Este es un MVP (Minimum Viable Product). Muchas de las características listadas en "Features a Futuro" están planificadas pero no implementadas aún.
