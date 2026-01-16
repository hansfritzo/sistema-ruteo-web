# Arquitectura Atomic Design

Este proyecto está organizado siguiendo los principios de **Atomic Design**, una metodología creada por Brad Frost que organiza los componentes en una jerarquía de cinco niveles distintos.

## Estructura de Carpetas

```
src/components/
├── atoms/           # Componentes básicos e indivisibles
├── molecules/       # Combinaciones simples de átomos
├── organisms/       # Componentes complejos
├── templates/       # Estructuras de página
└── pages/          # Instancias específicas con contenido
```

## Niveles de Atomic Design

### 🔹 Atoms (Átomos)
**Ubicación:** `src/components/atoms/`

Los átomos son los componentes más básicos e indivisibles de la interfaz. No se pueden descomponer más sin perder su funcionalidad.

**Ejemplos en este proyecto:**
- `Button` - Botones básicos
- `Input` - Campos de entrada
- `Label` - Etiquetas de texto
- `Card` - Tarjetas contenedoras
- `Badge` - Insignias
- `Alert` - Alertas
- `Checkbox` - Casillas de verificación
- `Switch` - Interruptores
- `Slider` - Controles deslizantes

**Características:**
- Componentes simples y reutilizables
- Sin dependencias de otros componentes del proyecto
- Pueden depender de librerías externas (Radix UI, Lucide React)

### 🔸 Molecules (Moléculas)
**Ubicación:** `src/components/molecules/`

Las moléculas son grupos de átomos que funcionan juntos como una unidad. Son componentes relativamente simples con una función específica.

**Ejemplos en este proyecto:**
- `ImageWithFallback` - Imagen con imagen de respaldo

**Características:**
- Combinan varios átomos
- Tienen una función específica y clara
- Más reutilizables que los organismos

### 🔶 Organisms (Organismos)
**Ubicación:** `src/components/organisms/`

Los organismos son componentes complejos compuestos de grupos de moléculas, átomos, u otros organismos. Forman secciones distintas de la interfaz.

**Ejemplos en este proyecto:**
- `Sidebar` - Barra lateral de navegación
- `TopBar` - Barra superior con breadcrumbs y acciones
- `RightPanel` - Panel lateral derecho con herramientas

**Características:**
- Componentes complejos y específicos
- Pueden contener lógica de negocio
- Forman secciones significativas de la UI

### 📄 Templates
**Ubicación:** `src/components/templates/`

Los templates son estructuras de página que organizan organismos en layouts. Se enfocan en la estructura del contenido, no en el contenido mismo.

**Estado actual:** Por definir según necesidades del proyecto

**Características:**
- Definen la estructura y layout de las páginas
- No contienen datos reales, solo placeholders
- Reutilizables para múltiples páginas similares

### 📱 Pages (Páginas)
**Ubicación:** `src/components/pages/`

Las páginas son instancias específicas de templates con contenido y datos reales. Son las vistas completas que los usuarios ven.

**Ejemplos en este proyecto:**
- `Dashboard` - Panel principal con estadísticas
- `CrearRuta` - Creación de nuevas rutas
- `VerRutas` - Visualización de rutas existentes
- `Optimizacion` - Optimización de rutas
- `Flota` - Gestión de vehículos
- `Mantenimiento` - Programación de mantenimientos
- `Conductores` - Gestión de conductores
- `Reportes` - Generación de reportes
- `Configuracion` - Configuración del sistema
- `Geozonas` - Gestión de geozonas

**Características:**
- Contenido real y específico
- Pueden conectarse a APIs y gestionar estado
- Representan las vistas completas de la aplicación

## Uso e Importaciones

### Importación Individual
```typescript
import { Button } from '@/components/atoms/button';
import { Sidebar } from '@/components/organisms/Sidebar';
import { Dashboard } from '@/components/pages/Dashboard';
```

### Importación desde Index
```typescript
import { Button, Input, Card } from '@/components/atoms';
import { Sidebar, TopBar } from '@/components/organisms';
import { Dashboard, CrearRuta } from '@/components/pages';
```

### Importación Global
```typescript
import { Button, Sidebar, Dashboard } from '@/components';
```

## Ventajas de esta Arquitectura

1. **Organización Clara:** Cada componente tiene un lugar específico según su complejidad y propósito
2. **Reutilización:** Los componentes de nivel inferior son altamente reutilizables
3. **Mantenibilidad:** Fácil localizar y modificar componentes
4. **Escalabilidad:** Estructura que crece de forma ordenada
5. **Consistencia:** Promueve un diseño coherente en toda la aplicación
6. **Testing:** Facilita las pruebas al tener componentes bien separados
7. **Documentación:** La estructura misma documenta la jerarquía de componentes

## Guías de Desarrollo

### ¿Dónde crear un nuevo componente?

1. **¿Es un componente básico de UI sin dependencias?** → `atoms/`
2. **¿Combina 2-3 átomos con una función específica?** → `molecules/`
3. **¿Es una sección compleja con múltiples partes?** → `organisms/`
4. **¿Es una estructura de layout reutilizable?** → `templates/`
5. **¿Es una vista completa con contenido específico?** → `pages/`

### Reglas Generales

- Los átomos NO deben importar otros componentes del proyecto
- Las moléculas solo importan átomos
- Los organismos pueden importar átomos, moléculas y otros organismos
- Los templates importan principalmente organismos
- Las pages pueden importar de cualquier nivel

## Referencias

- [Atomic Design por Brad Frost](https://atomicdesign.bradfrost.com/)
- [Pattern Lab](https://patternlab.io/)
