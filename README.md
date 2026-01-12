# Herramienta de Seguimiento de Talla, Peso e IMC - Endocrinología Infantil

## Descripción

Aplicación web completa para el seguimiento de talla, peso e IMC de pacientes pediátricos basada en los **Estudios Españoles de Crecimiento 2010** publicados por la Sociedad Española de Endocrinología Pediátrica (SEEP).

## Características

- ✅ Gráficas de crecimiento para niños y niñas (0-18 años)
- ✅ **Tres tipos de gráficas:** Talla, Peso e IMC
- ✅ Percentiles: P3, P10, P25, P50, P75, P90, P97
- ✅ **Gestión de pacientes con localStorage** - Los datos persisten en el navegador
- ✅ **Selector de pacientes** - Selecciona entre pacientes existentes o crea uno nuevo
- ✅ **Historial de mediciones** - Guarda múltiples mediciones por paciente
- ✅ **Visualización de evolución** - Todos los puntos de medición se muestran conectados en las gráficas
- ✅ **Tabla de historial** - Visualiza todas las mediciones anteriores con edad, talla, peso e IMC
- ✅ Cálculo automático de edad a partir de fecha de nacimiento
- ✅ Cálculo automático de IMC
- ✅ Fecha de medición por defecto: hoy (puede modificarse)
- ✅ Interfaz intuitiva y profesional
- ✅ Compatible con dispositivos móviles

## Uso

### Abrir la aplicación

1. Abre el archivo `index.html` en cualquier navegador web moderno (Chrome, Firefox, Safari, Edge)
2. No requiere instalación ni servidor web

### Trabajar con pacientes

#### Seleccionar un paciente existente

1. Usa el **selector de pacientes** en la parte superior
2. Selecciona un paciente de la lista desplegable
3. Los datos del paciente se cargarán automáticamente
4. Podrás ver su historial completo de mediciones

#### Crear un nuevo paciente

1. Deja seleccionado "-- Nuevo paciente --" en el selector
2. Completa el formulario con:
   - **Nombre del paciente**: Introduce el nombre completo
   - **Fecha de nacimiento**: Selecciona la fecha de nacimiento
   - **Sexo**: Selecciona Niño o Niña
   - **Talla (cm)**: Introduce la altura en centímetros
   - **Peso (kg)**: Introduce el peso en kilogramos
   - **Fecha de medición**: Por defecto es hoy, pero puedes modificarla
3. Haz clic en "Agregar Medición"

#### Agregar nuevas mediciones a un paciente existente

1. Selecciona el paciente del selector
2. Introduce solo los datos de la nueva medición:
   - **Talla (cm)**
   - **Peso (kg)**
   - **Fecha de medición** (por defecto: hoy)
3. Haz clic en "Agregar Medición"
4. La nueva medición se añadirá al historial

#### Eliminar un paciente

1. Selecciona el paciente que deseas eliminar
2. Haz clic en el botón "Eliminar Paciente"
3. Confirma la eliminación

### Visualizar las gráficas

- Una vez agregada una medición, se mostrarán automáticamente tres pestañas:
  - **Talla**: Gráfica de altura
  - **Peso**: Gráfica de peso
  - **IMC**: Gráfica de Índice de Masa Corporal
- Haz clic en cada pestaña para cambiar entre gráficas
- Todos los puntos de medición del paciente se muestran en rojo, conectados por líneas
- El historial completo se visualiza en una tabla debajo de la información del paciente

### Interpretar los resultados

- La aplicación calcula automáticamente:
  - La edad del paciente en cada medición
  - El IMC (se calcula automáticamente a partir de talla y peso)
- Las líneas de percentiles se muestran en diferentes colores:
  - **Rojo** (P3): Percentil 3
  - **Naranja** (P10): Percentil 10
  - **Amarillo** (P25): Percentil 25
  - **Verde** (P50): Percentil 50 (mediana)
  - **Azul** (P75): Percentil 75
  - **Morado** (P90): Percentil 90
  - **Gris oscuro** (P97): Percentil 97
- Los puntos rojos conectados muestran la evolución del paciente a lo largo del tiempo

## Datos de referencia

Los datos utilizados se basan en los **Estudios Españoles de Crecimiento 2010** de la SEEP, que proporcionan valores de referencia para la población española.

## Estructura del proyecto

```
endocrinoped/
├── index.html          # Página principal con formulario y contenedores
├── growth-data.js      # Datos de percentiles de crecimiento
├── app.js             # Lógica de la aplicación y renderizado de gráficas
└── README.md          # Este archivo
```

## Requisitos técnicos

- Navegador web moderno con soporte para:
  - HTML5 Canvas
  - ES6 JavaScript
  - CSS3

## Notas importantes

- La aplicación es válida para edades entre 0 y 18 años
- Los percentiles son aproximados y se calculan por interpolación
- Los datos de los pacientes se guardan en **localStorage del navegador**
  - Los datos persisten entre sesiones
  - Si borras el caché del navegador, perderás todos los datos
  - Los datos NO se sincronizan entre diferentes navegadores o dispositivos
  - Recomendado: Exportar o respaldar datos importantes periódicamente
- El IMC se calcula automáticamente usando la fórmula: peso (kg) / [talla (m)]²
- La fecha de medición se establece por defecto a la fecha actual
- Esta herramienta es de apoyo clínico y no sustituye el criterio médico profesional
- Los datos deben ser validados por un profesional sanitario

## Créditos

- Datos basados en: Estudios Españoles de Crecimiento 2010 (SEEP)
- Desarrollado para uso en consultas de endocrinología pediátrica

## Licencia

Este proyecto es de código abierto y se proporciona tal cual para uso educativo y clínico.
