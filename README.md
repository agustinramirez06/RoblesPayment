# 💳 RoblesPayment - Formulario de Pagos (Simulado)

¡Bienvenido al formulario de pagos RoblesPayment! Este proyecto es una aplicación web estática que simula un proceso de pago. Carga dinámicamente la lista de empresas desde una Google Sheet pública y permite al usuario "enviar" un pago, mostrando un resumen sin procesar transacciones reales ni almacenar datos.

## ✨ Características Principales

-   **Formulario de Pagos Intuitivo:** Un frontend (`index.html`) fácil de usar para que los usuarios ingresen los detalles de sus pagos.
-   **Carga Dinámica de Empresas:** La lista de empresas disponibles se carga directamente desde una Google Sheet pública en formato CSV, asegurando que los datos estén siempre actualizados.
-   **Simulación de Pago:** El formulario simula un proceso de pago exitoso, mostrando un resumen de la transacción sin realizar ninguna operación de backend o persistencia de datos.
-   **Experiencia de Usuario Guiada:** Pasos claros para el usuario, desde el llenado del formulario hasta la confirmación de la simulación del pago.

## 🚀 Estructura del Proyecto

```
.
├── .gitignore
├── index.html                  # 📄 Frontend: Formulario de pagos
├── README.md                   # 📖 Este archivo
├── assets/
│   ├── faviconPaulaRobles.png  # 🖼️ Favicon del sitio
│   └── paularobleslogo.png     # 🖼️ Logo de Paula Robles
├── css/
│   └── styles.css              # 🎨 Estilos para el formulario
└── js/
    └── scripts.js              # 💡 Lógica del frontend (carga de datos y simulación)
```

## 🛠️ Configuración

Este proyecto es una aplicación estática y no requiere configuración de backend.

### 1. 🌐 Google Sheet de Empresas

La aplicación obtiene la lista de empresas desde la siguiente URL pública de Google Sheet en formato CSV:

`https://docs.google.com/spreadsheets/d/e/2PACX-1vQmq-hn5gkCa4V5Aw_J8Kwux0lRdR5NGS4mxx5FIkYHNm-_tm8aQSWCBWD3_bD7Sz6dJ0AmyuDKz2RV/pub?gid=0&single=true&output=csv`

Asegúrate de que esta hoja contenga una columna `vigente` con valores 'si' para las empresas que deseas que aparezcan en el formulario, y columnas `ID_Empresa` y `Nombre`.

## ▶️ Cómo Ejecutar el Proyecto

Este es un proyecto de frontend puro. Para ejecutarlo:

1.  **Abre el Formulario con Live Server:**
    *   En VS Code, abre el archivo `index.html`.
    *   Haz clic derecho sobre `index.html` y selecciona "Open with Live Server" (requiere la extensión Live Server).
    *   El formulario se abrirá en tu navegador.

## 🔄 Flujo de Datos

1.  **Carga Inicial de Empresas:** Al cargar `index.html`, el archivo `js/scripts.js` realiza una solicitud `fetch` a la URL pública de Google Sheet (en formato CSV).
2.  **Parseo y Filtrado:** El contenido CSV es parseado. Se filtran las empresas donde la columna `vigente` es 'si'.
3.  **Población del Formulario:** Las empresas filtradas se utilizan para poblar dinámicamente el menú desplegable "Empresa" en el formulario.
4.  **Simulación de Envío:** Cuando el usuario completa el formulario y hace clic en "Pagar", la aplicación recopila los datos ingresados y simula un proceso de pago exitoso, mostrando un resumen en pantalla. **No se envía información a ningún servidor ni se persiste ningún dato.**

## ⚠️ Troubleshooting

-   **`Error: "No se pudieron cargar las empresas..."`**
    -   ➡️ Verifica tu conexión a internet.
    -   ➡️ Asegúrate de que la URL de la Google Sheet pública sea accesible y que la hoja contenga los datos esperados (columnas `vigente`, `ID_Empresa`, `Nombre`).
    -   ➡️ Abre la consola del navegador (F12) para ver mensajes de error más específicos relacionados con la solicitud `fetch`.
-   **`Error: "Por favor completa todos los campos"`**
    -   ➡️ Asegúrate de que todos los campos obligatorios del formulario estén llenos antes de intentar "pagar".

---

¡Esperamos que disfrutes explorando este formulario de pago simulado! Si tienes alguna pregunta o sugerencia, no dudes en contactar al equipo de desarrollo.
