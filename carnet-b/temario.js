// Temario. Cada tema: id (igual que en preguntas.js), nombre, icono (código de señal o "L"),
// frase de resumen, bloques de contenido, truco para recordar y señales relacionadas.

// --- Esquemas vistos desde arriba. Los coches circulan hacia la derecha: su izquierda queda arriba. ---
const coche = (x, y, c = '#0a4fd0', r = 0, w = 44) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="${-w / 2}" y="-10" width="${w}" height="20" rx="6" fill="${c}"/><rect x="${w / 2 - 17}" y="-8" width="7" height="16" rx="2" fill="#dcebff"/><rect x="${-w / 2 + 5}" y="-7" width="5" height="14" rx="2" fill="#dcebff"/></g>`;
const bici = (x, y) => `<g transform="translate(${x} ${y})"><rect x="-15" y="-1.5" width="30" height="3" rx="1.5" fill="#111"/><rect x="6" y="-8" width="3" height="16" rx="1.5" fill="#111"/><circle r="6" fill="#e30613"/></g>`;
const txt = (x, y, t, f = '#fff', a = 'middle', s = 14) => `<text x="${x}" y="${y}" fill="${f}" text-anchor="${a}" font-size="${s}" font-weight="700">${t}</text>`;
const raya = (y, d = '16 12', x1 = 0, x2 = 360) => `<line x1="${x1}" x2="${x2}" y1="${y}" y2="${y}" stroke="#fff" stroke-width="3" stroke-dasharray="${d}"/>`;
const svg = (h, alt, s, pie) => `<figure><svg viewBox="0 0 360 ${h}" role="img" aria-label="${alt}"><rect width="360" height="${h}" fill="#3c4148"/>${s}</svg><figcaption>${pie}</figcaption></figure>`;
const barras = (filas, max, pie) => `<figure class="barras">${filas.map(([n, a, b]) => `<div><b>${n}</b><span class="pista"><i style="width:${a / max * 100}%"></i><i class="b" style="width:${b / max * 100}%"></i></span><em>${a + b} m</em></div>`).join('')}<figcaption>${pie}</figcaption></figure>`;
const tabla = (cab, filas) => `<table><thead><tr>${cab.map(c => `<th>${c}</th>`).join('')}</tr></thead><tbody>${filas.map(f => `<tr>${f.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;

const FIG = {
  corredor2: svg(150, 'Autovía de dos carriles con atasco: los coches se apartan a los lados y la ambulancia pasa por el centro',
    raya(3, '0') + raya(147, '0') + `<rect y="55" width="360" height="40" fill="#00843d"/>` + [50, 130, 210, 290].map(x => coche(x, 28) + coche(x + 14, 122)).join('') + coche(110, 75, '#fff', 0, 58) + `<path d="M106 69v12M100 75h12" stroke="#e30613" stroke-width="4"/>` + txt(255, 80, 'Carril de emergencia'),
    'Dos carriles: el pasillo se abre en el centro.'),
  corredor3: svg(190, 'Autovía de tres carriles con atasco: el pasillo queda entre el carril izquierdo y el siguiente',
    raya(3, '0') + raya(187, '0') + `<rect y="48" width="360" height="38" fill="#00843d"/>` + [50, 130, 210, 290].map(x => coche(x, 25) + coche(x + 14, 112) + coche(x - 6, 160)).join('') + coche(110, 67, '#fff', 0, 58) + `<path d="M106 61v12M100 67h12" stroke="#e30613" stroke-width="4"/>` + txt(255, 72, 'Carril de emergencia'),
    'Tres o más: entre el carril izquierdo y el que tiene al lado.'),
  ciclista: svg(170, 'Coche adelantando a un ciclista con metro y medio de separación',
    raya(3, '0') + raya(85) + raya(167, '0') + coche(185, 62) + bici(185, 142) + `<path d="M185 76v54M179 82l6-7 6 7M179 124l6 7 6-7" stroke="#ffd400" stroke-width="3" fill="none"/>` + txt(200, 112, 'Mínimo 1,5 metros', '#ffd400', 'start') + `<path d="M60 62h70M120 54l12 8-12 8" stroke="#fff" stroke-width="3" fill="none"/>`,
    'Ocupa parte o todo el otro carril. Fuera de poblado, además, 20 km/h menos que el límite.'),
  derecha: `<figure><svg viewBox="0 0 360 230" role="img" aria-label="Cruce sin señales: pasa primero el coche que llega por la derecha"><rect width="360" height="230" fill="#8fae6d"/><rect y="75" width="360" height="80" fill="#3c4148"/><rect x="140" width="80" height="230" fill="#3c4148"/>${raya(115, '12 10', 0, 135) + raya(115, '12 10', 225, 360)}<line x1="180" x2="180" y1="0" y2="70" stroke="#fff" stroke-width="3" stroke-dasharray="12 10"/><line x1="180" x2="180" y1="160" y2="230" stroke="#fff" stroke-width="3" stroke-dasharray="12 10"/>${coche(85, 135, '#0a4fd0') + coche(200, 195, '#e30613', -90)}${txt(85, 178, 'Tú: esperas', '#10240a')}${txt(292, 200, 'Pasa primero', '#10240a')}</svg><figcaption>Sin señales, pasa el que llega por tu derecha.</figcaption></figure>`,
  agente: `<figure><svg viewBox="0 0 360 170" role="img" aria-label="Agente con el brazo levantado y agente con los brazos en horizontal"><rect width="360" height="170" fill="#dfe9f7"/>${[90, 270].map((x, i) => `<g transform="translate(${x} 0)" stroke-linecap="round"><path d="M-8 130V96M8 130V96" stroke="#14254a" stroke-width="12"/><rect x="-17" y="56" width="34" height="46" rx="8" fill="#c8e600"/><path d="M-17 78h34" stroke="#fff" stroke-width="5"/><circle cy="42" r="12" fill="#e2b08c"/><path d="M-13 37h26l-3-9h-20z" fill="#14254a"/><path d="${i ? 'M-16 64H-52M16 64H52' : 'M14 64L22 14M-15 64L-20 96'}" stroke="#c8e600" stroke-width="10"/></g>`).join('')}${txt(90, 158, 'Paran todos', '#14254a') + txt(270, 158, 'Paran de frente y detrás', '#14254a')}</svg><figcaption>Con los brazos en horizontal, se detiene quien se le acerca de frente o por detrás. El agente manda sobre cualquier otra señal.</figcaption></figure>`
};

const TEMAS = [
{ id: 'via', nombre: 'La vía y los carriles', icono: 'S-1a', resumen: 'Por dónde se circula y qué carril toca.',
  bloques: [
    ['Regla de oro: a la derecha', ['Se circula por la derecha y cerca del borde.', 'En curvas y cambios de rasante sin visibilidad, nunca ocupes la mitad izquierda, aunque no haya línea.', 'El arcén no es un carril: el coche solo lo usa en una emergencia.']],
    ['¿Qué carril elijo?', ['Fuera de poblado: el derecho. Los demás son para adelantar o cuando el tráfico lo aconseja.', 'En ciudad, con dos o más carriles: el que mejor te venga para tu destino.', 'Tres carriles y doble sentido con líneas discontinuas: el central solo para adelantar o girar a la izquierda.']],
    ['Carril de emergencia en un atasco', 'Es norma desde octubre de 2026. En autopista o autovía, si vas a paso de peatón o parado, abre un pasillo.', FIG.corredor2, FIG.corredor3],
    ['Con nieve en autovía', ['Prohibido adelantar.', 'Todos por la derecha, para dejar pasar a quitanieves y emergencias.']],
    ['Carriles especiales', ['Reversible: líneas dobles discontinuas a los dos lados. Luz de cruce siempre.', 'VAO: para vehículos con varios ocupantes. Un turismo con remolque no puede entrar.', 'Autopista y autovía: prohibidas para ciclomotores y patinetes eléctricos.']]
  ], truco: 'Piensa que el carril derecho es tu casa: sales cuando lo necesitas y vuelves.', senales: ['S-1', 'S-1a', 'S-1c', 'S-11', 'S-5'] },

{ id: 'senales', nombre: 'Señales, semáforos y agentes', icono: 'P-3', resumen: 'Quién manda y cómo leer una señal por su forma.',
  bloques: [
    ['¿Quién manda más?', '<ol><li>Agentes</li><li>Señalización circunstancial y balizas</li><li>Semáforos</li><li>Señales verticales</li><li>Marcas viales</li></ol>', 'Si dos señales del mismo tipo se contradicen, vale la más restrictiva.'],
    ['La forma ya te dice mucho', ['Triángulo con borde rojo: peligro.', 'Círculo con borde rojo: prohibido.', 'Círculo azul: obligatorio.', 'Rectángulo o cuadrado azul: información.', 'Fondo amarillo: obras.']],
    ['El agente', FIG.agente, ['Toques de silbato cortos: detente. Toque largo: sigue.', 'Bandera roja: calzada cerrada. Verde: abierta. Amarilla: atención.']],
    ['El semáforo', ['Rojo: detente.', 'Amarillo fijo: detente, salvo que no puedas hacerlo con seguridad.', 'Amarillo intermitente: precaución y, en su caso, ceder el paso.', 'Flecha verde: puedes ir hacia donde apunta, con cuidado.', 'Aspa roja sobre el carril: déjalo cuanto antes.']],
    ['Las marcas del suelo', ['Línea continua: no se pisa ni se cruza. Discontinua: sí se puede.', 'Si hay una de cada, vale la que está en tu lado.', 'Cebreado: no se entra.', 'Cuadrícula amarilla: no te quedes parado dentro.', 'Bordillo amarillo continuo: ni parar ni estacionar. Discontinuo: solo prohíbe estacionar.']]
  ], truco: 'Para el orden: Agente, Circunstancial, Semáforo, Vertical y Marca. De más «vivo» a más «pintado».', senales: ['R-1', 'R-2', 'R-101', 'R-100', 'R-303', 'P-18', 'S-47', 'S-28'] },

{ id: 'velocidad', nombre: 'Velocidad y distancias', icono: 'R-301', resumen: 'Los números que siempre caen en el examen.',
  bloques: [
    ['Límites para un turismo', tabla(['Vía', 'Máxima'], [['Autopista y autovía', '120'], ['Carretera convencional', '90'], ['Sin asfaltar', '30'], ['Travesía', '50'], ['Autovía dentro de ciudad', '80']]), 'Con remolque: 90 en autovía y 80 en convencional.'],
    ['En ciudad: 20, 30, 50', tabla(['Calle', 'Máxima'], [['Calzada y acera al mismo nivel', '20'], ['Un carril por sentido', '30'], ['Dos o más carriles por sentido', '50']]), 'El carril bus no cuenta como carril.'],
    ['También hay mínimas', ['Autopista y autovía: 60 km/h.', 'Resto de vías: la mitad de su límite genérico.', 'Si no llegas y te pueden alcanzar, enciende las luces de emergencia.']],
    ['Lo que tarda en parar un coche', barras([['50 km/h', 14, 14], ['90 km/h', 25, 46], ['120 km/h', 33, 81]], 114, 'Metros de reacción (azul) y de frenado (rojo). Cálculo aproximado: asfalto seco, 1 segundo de reacción.'), 'El doble de velocidad supone unas cuatro veces más frenada.'],
    ['Distancia de seguridad', ['La necesaria para no chocar si el de delante frena de golpe.', 'Elige un poste: cuando pase el de delante, cuenta dos segundos. Con lluvia, más.', 'Ya no se puede superar el límite en 20 km/h para adelantar.']]
  ], truco: 'Cuenta «mil ciento uno, mil ciento dos» desde que el coche de delante pasa un poste. Si llegas antes, vas muy cerca.', senales: ['R-301', 'R-411', 'R-501', 'S-7', 'R-300'] },

{ id: 'prioridad', nombre: 'Prioridad de paso', icono: 'R-1', resumen: 'Quién pasa primero en cada cruce.',
  bloques: [
    ['Si no hay señales', FIG.derecha, 'Regla general: pasa quien viene por tu derecha. Excepciones:', ['Vía asfaltada antes que camino de tierra.', 'Tranvías y trenes, siempre primero.', 'En la glorieta, el que ya está dentro.', 'En la autovía, el que ya circula por ella.']],
    ['Pasos estrechos', ['Manda la señal, si la hay.', 'Sin señal: pasa quien entró primero.', 'En cuesta fuerte (7 % o más): pasa el que sube.']],
    ['No bloquees el cruce', 'Aunque el semáforo esté verde, si te vas a quedar en medio, no entres.'],
    ['Emergencias', ['Ambulancia, bomberos o policía con luces y sirena: apártate, normalmente a la derecha.', 'Policía detrás con luz roja destellante: para a la derecha, delante de su coche, y quédate dentro.']]
  ], truco: 'En las señales de paso estrecho, la flecha roja es la que espera. Mira si es la tuya.', senales: ['R-1', 'R-2', 'R-3', 'R-4', 'R-5', 'R-6', 'P-1', 'P-2', 'P-4'] },

{ id: 'vulnerables', nombre: 'Peatones, bicis y patinetes', icono: 'S-13', resumen: 'Los que no llevan carrocería que los proteja.',
  bloques: [
    ['El peatón pasa primero…', ['En pasos de peatones, aceras y zonas peatonales.', 'Cuando giras y hay gente cruzando la calle a la que entras, aunque no haya paso.', 'Al subir o bajar del autobús en su parada.']],
    ['Adelantar a un ciclista', FIG.ciclista, ['Con más de un carril por sentido: cambia de carril por completo.', 'Un grupo cuenta como un solo vehículo: si el primero entra en la glorieta, pasan todos.', 'No dejar 1,5 m cuesta 6 puntos.']],
    ['En ciudad', ['Deja al menos 5 metros con la bici que va delante de ti.', 'Las bicis van preferentemente por el centro del carril.', 'Ningún vehículo puede circular por la acera.']],
    ['Patinetes eléctricos (VMP)', ['Desde 15 años y con casco.', 'Prohibidos en aceras, travesías, carreteras y autovías.', 'Luces siempre encendidas.']],
    ['Zonas tranquilas', ['Zona de coexistencia: máximo 20 km/h.', 'Zona de estancia y juego: máximo 10 km/h.', 'En las dos, el peatón tiene prioridad.']]
  ], truco: 'Abre la puerta del coche con la mano contraria: te obliga a girarte y ver si viene una bici.', senales: ['S-13', 'P-20a', 'P-21a', 'P-22b', 'S-47', 'S-28', 'R-407a', 'R-420'] },

{ id: 'maniobras', nombre: 'Girar, incorporarse y marcha atrás', icono: 'R-403a', resumen: 'Mirar, avisar y hacer.',
  bloques: [
    ['Siempre en este orden', '<ol><li>Mira por los espejos y el ángulo muerto</li><li>Avisa con el intermitente</li><li>Haz la maniobra si es segura</li></ol>', 'El intermitente avisa, pero no te da prioridad.'],
    ['Entrar y salir de la autovía', ['Entrar: mira al principio del carril de aceleración, acelera y cede el paso.', 'Salir: ponte a la derecha con tiempo, entra pronto en el carril de deceleración y frena ahí.', '¿Te pasaste la salida? Sigue hasta la siguiente.']],
    ['Girar', ['A la derecha: pegado a la derecha.', 'A la izquierda en calle de un sentido: pegado a la izquierda.', 'A la izquierda en doble sentido: junto a la línea central, sin pisarla.']],
    ['Cambiar de sentido', 'Prohibido en túneles, pasos a nivel, autopistas y donde no se puede adelantar, salvo que se autorice expresamente.'],
    ['Marcha atrás', ['Solo si no hay otra opción o para completar una maniobra.', 'Máximo 15 metros y sin invadir un cruce.', 'Nunca en autopista ni autovía.']]
  ], truco: '15 metros de marcha atrás son unos tres coches y medio en fila.', senales: ['R-302', 'R-303', 'R-304', 'R-402', 'R-403a', 'S-22', 'S-25'] },

{ id: 'adelantar', nombre: 'Adelantar', icono: 'R-305', resumen: 'La maniobra con más riesgo: ante la duda, no.',
  bloques: [
    ['Por la izquierda, salvo…', ['Que el de delante vaya a girar a la izquierda: por la derecha si hay sitio.', 'En ciudad, con dos o más carriles en tu sentido: también se puede por la derecha.']],
    ['Antes de salir, comprueba', ['Que ves suficiente y nadie viene de frente.', 'Que nadie te está adelantando a ti.', 'Que el de delante no va a adelantar.', 'Que tendrás hueco para volver.']],
    ['Prohibido adelantar', ['En curvas y cambios de rasante sin visibilidad.', 'En pasos de peatones, pasos a nivel y cerca de ellos.', 'En cruces, con excepciones como las glorietas o si tienes prioridad señalizada.', 'En túneles con un solo carril en tu sentido.']],
    ['Con línea continua sí puedes rebasar…', 'A un coche averiado, o a bicis, ciclomotores, VMP, peatones y animales que van despacio, si no hay ningún peligro.'],
    ['Coche averiado en tu carril', 'Deja 1,5 metros y ve al menos 20 km/h por debajo del límite. Es norma desde octubre de 2026.'],
    ['Si te adelantan a ti', 'Pégate a la derecha y no aceleres. Si surge peligro, reduce.']
  ], truco: 'Si tienes que preguntarte «¿me da tiempo?», la respuesta es no.', senales: ['R-305', 'R-306', 'R-502', 'P-25', 'S-1c'] },

{ id: 'parar', nombre: 'Parar y estacionar', icono: 'S-17', resumen: 'Menos de dos minutos cambia todo.',
  bloques: [
    ['Tres palabras distintas', tabla(['Palabra', 'Qué es'], [['Detención', 'Por el tráfico, una emergencia o una norma'], ['Parada', 'Menos de 2 minutos sin abandonar el coche'], ['Estacionamiento', 'Todo lo demás']])],
    ['Dónde', ['Carretera: fuera de la calzada, a la derecha, sin ocupar el arcén transitable.', 'Ciudad: junto al borde derecho. En calles de sentido único, también a la izquierda.']],
    ['Ni parar ni estacionar', ['Curvas y cambios de rasante sin visibilidad, y túneles.', 'Pasos de peatones, de ciclistas y a nivel.', 'Carril bus y carril bici.', 'Autopistas y autovías, salvo zonas habilitadas.', 'Donde tapes una señal.']],
    ['Parar sí, estacionar no', ['Doble fila y vados, si no estorbas.', 'Zonas de carga y descarga.', 'Donde haya una señal con un solo trazo rojo.']],
    ['Antes de irte', ['Freno de estacionamiento y motor apagado.', 'Cuesta arriba: primera. Cuesta abajo: marcha atrás.', 'Al menos 3 metros hasta una línea continua o el otro borde.']]
  ], truco: 'Un trazo rojo prohíbe una cosa (estacionar). Dos trazos, en aspa, prohíben dos (parar y estacionar).', senales: ['R-307', 'R-308', 'R-308e', 'R-309', 'S-17'] },

{ id: 'luces', nombre: 'Luces y claxon', icono: 'R-413', resumen: 'Ver, que te vean y no deslumbrar.',
  bloques: [
    ['Qué luz en cada momento', tabla(['Situación', 'Luz'], [['Noche en ciudad', 'Cruce'], ['Noche en carretera iluminada', 'Cruce'], ['Noche en carretera oscura', 'Carretera'], ['Túnel iluminado, también de día', 'Cruce'], ['Lluvia fuerte, niebla o nieve', 'Cruce o antiniebla delantera']])],
    ['No deslumbres', ['Cambia a cruce en cuanto puedas molestar a alguien, venga de frente o vaya delante.', 'Si te deslumbran: reduce y mira al borde derecho.']],
    ['Antiniebla trasera', 'Solo con niebla espesa, lluvia muy intensa, nevada fuerte o humo denso. Apágala después.'],
    ['Claxon', ['En ciudad: solo para evitar un accidente.', 'Fuera de poblado: también para avisar de que adelantas.']],
    ['De día', 'Las motos llevan siempre la luz de cruce. Los coches, en carriles reversibles, en túneles y con mala visibilidad.']
  ], truco: 'Cortas para cruzarte, largas para la carretera vacía.', senales: ['R-413', 'S-24', 'S-5', 'P-33', 'R-310'] },

{ id: 'seguridad', nombre: 'Cinturón, sillas y carga', icono: 'R-417', resumen: 'Lo que te salva si algo sale mal.',
  bloques: [
    ['Cinturón', ['Todos, siempre, también detrás y en ciudad.', 'Pegado al cuerpo: clavícula y caderas.', 'El conductor puede quitárselo para dar marcha atrás o aparcar.', 'Embarazadas también, con la banda por debajo de la barriga.']],
    ['Niños', ['Silla obligatoria hasta 135 cm, incluidos.', 'Siempre detrás. Delante solo si no hay asientos traseros, están ocupados por otros niños con silla o no caben todas.', 'Silla mirando hacia atrás en el asiento delantero: airbag desactivado.']],
    ['Reposacabezas', 'Su parte alta, a la altura de la parte alta de tu cabeza.'],
    ['Carga', ['Lo pesado, abajo y sujeto en el maletero. Nada suelto en la bandeja.', 'Puede sobresalir por detrás un 10 % del largo del coche, o un 15 % si no se puede dividir.', 'Se señaliza con el panel V-20 y, de noche, además con luz roja.']],
    ['Chaleco', 'Póntelo al bajar en carretera, también de día. Guárdalo dentro del coche, no en el maletero.'],
    ['En moto', 'Casco y calzado cerrado siempre. Guantes, en vías interurbanas.']
  ], truco: 'Piensa en 1,35 m: hasta esa altura, incluida, siempre con silla.', senales: ['R-417'] },

{ id: 'conductor', nombre: 'Alcohol, móvil, puntos y permiso', icono: 'L', resumen: 'Tú eres la pieza más importante del coche.',
  bloques: [
    ['Alcohol: máximos', tabla(['Conductor', 'Aire', 'Sangre'], [['Novel (2 primeros años)', '0,15 mg/l', '0,3 g/l'], ['General', '0,25 mg/l', '0,5 g/l']]), 'Lo único seguro es 0,0. Nada acelera su eliminación: ni café ni ducha. Las drogas están prohibidas siempre.'],
    ['Tus puntos', 'Empiezas con 8. Tras dos años sin perder ninguno, tendrás 12.', tabla(['Infracción', 'Puntos'], [['Móvil en la mano', '6'], ['No dejar 1,5 m al ciclista', '6'], ['Negarte al control', '6'], ['Saltarte un STOP o un semáforo en rojo', '4'], ['No llevar cinturón', '4'], ['Conducir con auriculares', '3']])],
    ['Sueño y cansancio', ['Descansa cada 2 horas o 200 km.', 'Si tienes sueño, para y duerme. La música y el aire no sirven.', 'Cuidado con los medicamentos: lee el prospecto.']],
    ['Radares', 'Los avisadores (apps) son legales. Los detectores y los inhibidores, no.'],
    ['Tu permiso B', ['Coches de hasta 3.500 kg y 9 plazas contando la tuya.', 'Remolque de hasta 750 kg.', 'Placa «L» durante un año, atrás a la izquierda.', 'Se renueva cada 10 años hasta los 65.']]
  ], truco: 'Novel: 0,15 en aire y el doble, 0,3, en sangre. General: 0,25 en aire y el doble, 0,5, en sangre.', senales: [] },

{ id: 'emergencia', nombre: 'Averías y primeros auxilios', icono: 'S-27', resumen: 'Qué hacer cuando algo va mal.',
  bloques: [
    ['PAS', '<ol><li><b>Proteger:</b> señaliza y evita otro accidente</li><li><b>Avisar:</b> llama al 112</li><li><b>Socorrer:</b> ayuda sin empeorar las cosas</li></ol>'],
    ['Si se avería el coche', ['Enciende las luces de emergencia.', 'Pon la baliza V-16 conectada en el techo, sin bajarte si puedes. Sustituye a los triángulos desde enero de 2026.', 'Chaleco puesto y sal por el lado contrario al tráfico, a un lugar fuera de la vía.', 'Si salir es peligroso, quédate dentro con el cinturón.']],
    ['En un túnel', ['Atasco: motor apagado, luces de posición y dentro del coche.', 'Incendio: coche a la derecha, motor apagado, llave puesta y sal en sentido contrario al fuego.']],
    ['Con heridos', ['No los muevas, salvo peligro inmediato.', 'No quites el casco.', 'Si sangra mucho: presiona la herida.', 'No le des de comer ni de beber.', 'Si no respira: 30 compresiones y 2 ventilaciones, a 100-120 por minuto.']]
  ], truco: 'PAS: primero tú a salvo. Un socorrista atropellado no ayuda a nadie.', senales: ['S-27', 'S-34', 'S-23', 'P-32', 'S-16'] },

{ id: 'coche', nombre: 'El coche y el mal tiempo', icono: 'P-19', resumen: 'Mantenimiento básico y conducción segura.',
  bloques: [
    ['Neumáticos', ['Dibujo mínimo: 1,6 mm.', 'Presión: en frío y una vez al mes.', 'Poca presión gasta los bordes. Demasiada, el centro.']],
    ['Testigos del cuadro', ['Rojo: para cuanto antes en un lugar seguro.', 'Amarillo o naranja: revísalo pronto.', 'Verde o azul: algo está encendido, como las luces.']],
    ['ITV del turismo', tabla(['Edad del coche', 'ITV'], [['Hasta 4 años', 'No'], ['De 4 a 10 años', 'Cada 2 años'], ['Más de 10 años', 'Cada año']])],
    ['Ayudas', ['ABS: evita que las ruedas se bloqueen. Freno a fondo y sin soltar.', 'ESP: ayuda a no derrapar.', 'No hacen milagros: con hielo, la clave es ir despacio.']],
    ['Mal tiempo', ['Aquaplaning: suelta el acelerador, sujeta el volante y no frenes.', 'Hielo: todo muy suave.', 'Viento: reduce y sujeta firme, sobre todo al adelantar camiones.', 'Bajadas largas: marcha corta.']],
    ['Gastar menos', 'Marchas largas, velocidad constante y anticiparte a las frenadas.']
  ], truco: 'Un euro ayuda a mirar el neumático: si ves entera la corona dorada al meterlo en el dibujo, revísalo en el taller.', senales: ['P-19', 'P-29', 'P-34', 'R-412', 'P-16a'] }
];

// Cambios recientes que muchas apps antiguas aún no recogen.
const NOVEDADES = [
  ['Pasillo de emergencia', 'En los atascos de autovía hay que abrir paso.', 'via'],
  ['Nieve en autovía', 'Prohibido adelantar y todos por la derecha.', 'via'],
  ['Adelantar a ciclistas', 'Fuera de poblado, 20 km/h menos que el límite.', 'vulnerables'],
  ['Coches averiados', '1,5 metros y 20 km/h menos al rebasarlos.', 'adelantar'],
  ['5 metros con la bici', 'Distancia mínima por detrás en ciudad.', 'vulnerables'],
  ['Baliza V-16 conectada', 'Desde enero de 2026 sustituye a los triángulos.', 'emergencia']
];
