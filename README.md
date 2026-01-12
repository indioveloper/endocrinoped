# Herramienta de Seguimiento de Talla - Endocrinología Infantil

## Descripción

Aplicación web para el seguimiento de la talla de pacientes pediátricos basada en los **Estudios Españoles de Crecimiento 2010** publicados por la Sociedad Española de Endocrinología Pediátrica (SEEP).

## Características

- ✅ Gráficas de crecimiento para niños y niñas (0-18 años)
- ✅ Percentiles: P3, P10, P25, P50, P75, P90, P97
- ✅ Cálculo automático de edad a partir de fecha de nacimiento
- ✅ Visualización del punto del paciente en la gráfica correspondiente
- ✅ Cálculo del percentil aproximado del paciente
- ✅ Interfaz intuitiva y profesional
- ✅ Compatible con dispositivos móviles

## Uso

### Abrir la aplicación

1. Abre el archivo `index.html` en cualquier navegador web moderno (Chrome, Firefox, Safari, Edge)
2. No requiere instalación ni servidor web

### Ingresar datos del paciente

1. **Nombre del paciente**: Introduce el nombre completo
2. **Fecha de nacimiento**: Selecciona la fecha de nacimiento del paciente
3. **Sexo**: Selecciona Niño o Niña
4. **Talla (cm)**: Introduce la altura medida en centímetros
5. **Fecha de medición**: Introduce la fecha en que se tomó la medida (por defecto: hoy)
6. Haz clic en "Graficar Talla"

### Interpretar los resultados

- La aplicación calcula automáticamente la edad del paciente en el momento de la medición
- Se muestra la gráfica correspondiente (niños o niñas) con el punto del paciente marcado en rojo
- Se indica el percentil aproximado en el que se encuentra el paciente
- Las líneas de percentiles se muestran en diferentes colores:
  - **Rojo** (P3): Percentil 3
  - **Naranja** (P10): Percentil 10
  - **Amarillo** (P25): Percentil 25
  - **Verde** (P50): Percentil 50 (mediana)
  - **Azul** (P75): Percentil 75
  - **Morado** (P90): Percentil 90
  - **Gris oscuro** (P97): Percentil 97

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
- Esta herramienta es de apoyo clínico y no sustituye el criterio médico profesional
- Los datos deben ser validados por un profesional sanitario

## Créditos

- Datos basados en: Estudios Españoles de Crecimiento 2010 (SEEP)
- Desarrollado para uso en consultas de endocrinología pediátrica

## Licencia

Este proyecto es de código abierto y se proporciona tal cual para uso educativo y clínico.
