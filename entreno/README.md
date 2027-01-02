# Fuerza y definición

App personal de entrenamiento. Trae cargada la tabla de 26 semanas que empieza el 4 de enero de 2027.

- **Hoy**: el entreno del día, serie a serie, con contador de descanso que se puede saltar.
- **Tabla**: cambiar ejercicios, series, repeticiones, pesos y descansos, a mano o subiendo un documento (PDF, Word, Excel, CSV o texto).
- **Progreso**: resumen de cada mes, récords, gráfica de cada ejercicio, peso corporal y cintura.
- **Ajustes**: sonidos, semana de descarga, copias de seguridad y tablas anteriores.

## Abrirla

No necesita instalación ni compilación. Sirve la carpeta con cualquier servidor estático, por ejemplo `npx serve entreno`.
Así los datos se guardan en ese navegador. Publicada como artefacto de Claude se guardan en la cuenta de quien la usa.

## Archivos

| Archivo | Qué contiene |
|---|---|
| `data.js` | La tabla inicial (`PLAN0`), la biblioteca de ejercicios y la guía |
| `figures.js` | Los dibujos animados |
| `core.js` | Cálculos: semanas del ciclo, progresión, récords, resumen mensual y lectura de documentos |
| `store.js` | Guardado local y sincronización |
| `app.js`, `app.css`, `index.html` | Pantallas y estilo |

## Datos guardados

Un documento por elemento, con `t` (tipo) y `u` (milisegundos; gana el más reciente):
`plan` (tabla actual), `cfg` (ajustes), `s…` (entrenos), `m…` (medidas) y `o…` (tablas anteriores).
Los borrados quedan como `{del: 1, t, u}`. Si no hay `plan`, se usa `PLAN0`.
