// Guía para sacarse el permiso B sin autoescuela.
// Fuentes: Reglamento General de Conductores (BOE-A-2009-9481), Orden de 29 de julio de 1981 (BOE-A-1981-17675) y dgt.es.
const PASOS = [
  ['Pasa el reconocimiento médico', 'En un centro médico para conductores. El informe vale 90 días.'],
  ['Paga la tasa 2.1 de la DGT', 'En 2026 son 94,05 €. Incluye el teórico y el práctico, con dos intentos en total. Si suspendes dos veces, se paga otra.'],
  ['Pide el examen teórico', 'En tu Jefatura de Tráfico o en la sede electrónica. Necesitas DNI o NIE, foto de 32 × 26 mm, el informe médico y la solicitud. Si la web no funciona, llama al 060.'],
  ['Aprueba el teórico', '30 preguntas en 30 minutos, con 3 fallos como máximo. El aprobado vale 2 años.'],
  ['Pide la licencia de aprendizaje', 'Se pide en la Jefatura con el teórico aprobado. Se da una sola vez y dura 8 meses como máximo.'],
  ['Avisa al seguro del coche', 'Tráfico te pedirá un justificante de que la aseguradora sabe que se usa para aprender.'],
  ['Haz las prácticas', 'Siempre con tu acompañante, que va a cargo del doble mando.'],
  ['Aprueba el práctico', 'Al menos 25 minutos conduciendo. Suspendes con 1 falta eliminatoria, 2 deficientes, 1 deficiente y 5 leves, o 10 leves.']
];
const LIBRE = [
  ['Quién puede enseñarte', ['Un familiar, amigo o vecino, sin cobrar.', 'Con el permiso B desde hace más de 5 años.', 'Sin condenas ni ciertas sanciones graves de tráfico en los últimos 5 años.', 'Que no haya acompañado a otra persona en los últimos 12 meses.', 'Si es profesor de autoescuela, solo puede enseñar así a su cónyuge, hijos, padres o hermanos.']],
  ['Cómo tiene que ser el coche', ['Turismo normal de cambio manual, de al menos 3,45 metros.', 'Con doble mando de freno y embrague.', 'Dos espejos interiores y dos exteriores.', 'Placas de prácticas selladas por Tráfico, delante y detrás.', 'A nombre tuyo, de tu acompañante o de un familiar directo tuyo.']],
  ['Límites en las prácticas', ['Máximo 40 km/h en ciudad y 80 km/h en carretera.', 'Sin remolque.', 'En festivos y vísperas, no se puede practicar en autopistas, autovías ni carreteras nacionales.', 'Las maniobras, en las zonas que indique el ayuntamiento.']],
  ['Si en casa aprendéis dos', ['La misma persona no puede acompañar a las dos hasta pasados 12 meses.', 'El mismo coche tampoco sirve para dos aprendices a la vez.', 'Podéis hacer el teórico juntas y repartir el práctico: otra persona y otro coche, o una con autoescuela.']]
];
