/* Tabla original (PDF «Fuerza y definición», 2027) y biblioteca de ejercicios.
   Carga (l): barra = peso total · manc = por mancuerna · maq · polea · corp = ayuda o lastre · nada = sin peso */
const WD = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
const LOADS = { barra: ['Barra, peso total', 2.5], manc: ['Por mancuerna', 2], maq: ['Máquina', 5], polea: ['Polea', 2.5], corp: ['Peso corporal, ayuda o lastre', 2.5], nada: ['Sin peso', 0] };
const GROUPS = ['Pecho', 'Espalda', 'Press de hombros', 'Hombro lateral', 'Hombro posterior', 'Bíceps', 'Tríceps', 'Cuádriceps', 'Isquios', 'Glúteo', 'Gemelos', 'Abdomen', 'Cardio y agarre'];

const LIB = [
  // nombre | dibujo | grupo | carga | técnica
  ['Press de banca con barra', 'bench', 0, 'barra', 'Junta los omóplatos y apoya los pies. Baja al centro del pecho sin rebote. Usa topes o ayuda.'],
  ['Press de pecho en máquina', 'machpress', 0, 'maq', 'Ajusta el asiento para que los agarres queden a mitad del pecho. Empuja sin despegar la espalda.'],
  ['Press horizontal en máquina', 'machpress', 0, 'maq', 'Agarres a mitad del pecho, hombros apoyados en el respaldo. Empuja y vuelve despacio.'],
  ['Press inclinado con mancuernas', 'incdb', 0, 'manc', 'Inclina el banco unos 20-30°. Baja las mancuernas a los lados del pecho y empuja hacia arriba.'],
  ['Press inclinado con barra', 'incbar', 0, 'barra', 'Banco a 20-30°. Baja la barra a la parte alta del pecho con control y empuja.'],
  ['Press inclinado en máquina', 'incmach', 0, 'maq', 'Ajusta el asiento para que los agarres salgan de la parte alta del pecho. Mantén las muñecas rectas.'],
  ['Press declinado en máquina', 'decmach', 0, 'maq', 'Usa una máquina que empuje hacia delante y algo hacia abajo. Mantén los hombros apoyados.'],
  ['Cruces en polea', 'fly', 0, 'polea', 'Abre hasta un estiramiento cómodo y vuelve a juntar las manos delante del pecho como en un abrazo.'],
  ['Aperturas en máquina', 'pecdeck', 0, 'maq', 'Espalda apoyada y codos algo flexionados. Junta las manos delante y abre hasta un estiramiento cómodo.'],
  ['Fondos en paralelas', 'dip', 0, 'corp', 'Inclina un poco el tronco. Baja hasta que el brazo quede paralelo al suelo y empuja.'],
  ['Flexión inclinada', 'pushupinc', 0, 'nada', 'Manos en un soporte alto y firme, cuerpo en línea. Baja el pecho con control. Deja 3 repeticiones en reserva.'],
  ['Flexiones', 'pushup', 0, 'nada', 'Cuerpo en línea de cabeza a talones. Baja el pecho cerca del suelo y empuja.'],
  ['Dominada neutra o asistida', 'pullupA', 1, 'corp', 'Palmas enfrentadas. Lleva los codos hacia las costillas y baja controlado, sin balanceo.'],
  ['Dominada asistida neutra', 'pullupA', 1, 'corp', 'Palmas enfrentadas y rodillas en el soporte. Lleva los codos hacia las costillas y baja controlado.'],
  ['Dominadas', 'pullup', 1, 'corp', 'Cuelga con los brazos estirados. Tira con los codos hacia abajo hasta pasar la barbilla y baja despacio.'],
  ['Jalón al pecho con agarre neutro', 'pulldown', 1, 'polea', 'Baja el agarre hacia la parte alta del pecho. Mantén el torso casi vertical y suelta con control.'],
  ['Jalón neutro al pecho', 'pulldown', 1, 'polea', 'Baja el agarre hacia la parte alta del pecho con el torso casi vertical y suelta con control.'],
  ['Remo sentado en polea', 'row', 1, 'polea', 'Lleva el agarre al abdomen sin echarte atrás. Deja que los brazos se estiren sin redondear la espalda.'],
  ['Remo con pecho apoyado', 'csrow', 1, 'maq', 'Mantén el pecho contra el soporte. Lleva los codos atrás sin subir los hombros.'],
  ['Remo con barra', 'barrow', 1, 'barra', 'Cadera atrás y espalda recta. Lleva la barra al ombligo y baja con control.'],
  ['Remo con mancuerna', 'dbrow', 1, 'manc', 'Apoya mano y rodilla en el banco. Lleva el codo hacia la cadera sin girar el tronco.'],
  ['Jalón de brazos rectos', 'straight', 1, 'polea', 'Inclínate un poco y baja la barra hasta los muslos. Mantén constante la pequeña flexión del codo.'],
  ['Pullover en máquina', 'pullover', 1, 'maq', 'Espalda apoyada. Baja los brazos desde arriba hasta los muslos y vuelve despacio.'],
  ['Press de hombros sentado', 'ohpdb', 2, 'manc', 'Con mancuernas y respaldo alto, empieza con los codos ligeramente delante del torso. Empuja sin arquear la espalda.'],
  ['Press de hombro en máquina', 'ohpmach', 2, 'maq', 'Espalda apoyada y agarres a la altura de los hombros. Empuja hacia arriba sin bloquear de golpe.'],
  ['Press militar con barra', 'ohpbar', 2, 'barra', 'De pie, abdomen y glúteos firmes. Empuja la barra por delante de la cara hasta estirar los brazos.'],
  ['Elevación lateral con mancuernas', 'lat', 3, 'manc', 'Con los codos algo flexionados, abre los brazos hasta la altura de los hombros. Evita el impulso.'],
  ['Elevación lateral en máquina', 'latmach', 3, 'maq', 'Apoya los brazos en los rodillos y sube hasta la altura de los hombros. Baja despacio.'],
  ['Elevación lateral en polea', 'latcable', 3, 'polea', 'Con las poleas bajas cruzadas, abre los brazos hasta la altura de los hombros y baja despacio.'],
  ['Apertura inversa en máquina', 'revfly', 4, 'maq', 'Mira al respaldo, apoya el pecho y abre los brazos hacia atrás. Evita subir los hombros.'],
  ['Pájaros con mancuernas y pecho apoyado', 'birds', 4, 'manc', 'Pecho en el banco inclinado. Abre los brazos hacia los lados con los codos algo flexionados.'],
  ['Tirón a la cara con cuerda', 'facepull', 4, 'polea', 'Lleva la cuerda a la frente abriendo las manos. Codos altos y pausa breve al final.'],
  ['Curl inclinado con mancuernas', 'curlinc', 5, 'manc', 'Apoya la espalda en el banco inclinado. Flexiona el codo con la palma hacia arriba sin adelantar el hombro.'],
  ['Curl de bíceps con barra Z', 'curlbar', 5, 'barra', 'Usa la barra ondulada. Sube con los codos junto al torso y baja sin mover la espalda.'],
  ['Curl de bíceps con mancuernas', 'curldb', 5, 'manc', 'Codos junto al torso y palmas arriba. Sube sin balancear y baja despacio.'],
  ['Curl martillo con mancuernas', 'hammer', 5, 'manc', 'Con las palmas enfrentadas, flexiona ambos codos a la vez. No balancees el tronco.'],
  ['Curl en polea baja', 'curlcable', 5, 'polea', 'Codos quietos junto al torso. Sube el agarre y baja manteniendo la tensión.'],
  ['Curl de bíceps en polea', 'curlcable', 5, 'polea', 'Codos quietos junto al torso. Sube el agarre y baja manteniendo la tensión.'],
  ['Curl martillo con cuerda', 'curlrope', 5, 'polea', 'Sujeta la cuerda con las palmas enfrentadas. Sube con los codos quietos y baja despacio.'],
  ['Extensión de tríceps con cuerda', 'pushdown', 6, 'polea', 'Codos junto al cuerpo. Empuja la cuerda hacia los muslos y regresa sin balancearte.'],
  ['Extensión en polea con barra', 'pushbar', 6, 'polea', 'Codos junto al cuerpo. Empuja la barra hasta estirar los brazos y vuelve despacio.'],
  ['Tríceps por encima de la cabeza', 'ohtri', 6, 'polea', 'De espaldas a la polea, estira los codos desde detrás de la cabeza sin arquear la zona lumbar.'],
  ['Extensión de tríceps en máquina', 'trimach', 6, 'maq', 'Brazos apoyados en la almohadilla. Estira los codos del todo y vuelve con control.'],
  ['Sentadilla con barra', 'squat', 7, 'barra', 'Coloca los seguros. Mantén todo el pie apoyado y las rodillas en la línea de los dedos. Sube sin perder postura.'],
  ['Sentadilla hack guiada', 'hack', 7, 'maq', 'Espalda pegada al respaldo y pies a la anchura de los hombros. Baja con control y empuja con todo el pie.'],
  ['Sentadilla en máquina pendular', 'hack', 7, 'maq', 'Espalda pegada al respaldo. Deja que la máquina marque el arco, baja profundo y cómodo y empuja con todo el pie.'],
  ['Sentadilla goblet', 'goblet', 7, 'manc', 'Sujeta una mancuerna junto al pecho. Baja entre las piernas con el torso erguido.'],
  ['Prensa de piernas', 'legpress', 7, 'maq', 'Apoya pelvis y espalda. Baja hasta antes de que la cadera se despegue del respaldo.'],
  ['Extensión de cuádriceps', 'legext', 7, 'maq', 'Coloca el rodillo por encima del tobillo. Estira la rodilla, pausa un instante y baja despacio.'],
  ['Extensión unilateral en la misma máquina', 'legext', 7, 'maq', 'Una pierna cada vez. Estira la rodilla, pausa un instante y baja despacio. Completa ambos lados.'],
  ['Zancada atrás con mancuernas', 'lunge', 7, 'manc', 'Da un paso atrás, baja con control y vuelve empujando con el pie delantero. Completa ambos lados.'],
  ['Zancada estática con apoyo', 'splitsquat', 7, 'manc', 'Pies fijos, uno delante y otro detrás. Baja en vertical y sujétate a un apoyo si lo necesitas.'],
  ['Sentadilla búlgara', 'bulgarian', 7, 'manc', 'Empeine trasero en el banco. Baja en vertical y empuja con todo el pie delantero.'],
  ['Curl femoral sentado', 'legcurlseat', 8, 'maq', 'Alinea la rodilla con el eje de la máquina y acerca los talones al asiento sin levantar la cadera.'],
  ['Curl femoral tumbado', 'legcurllie', 8, 'maq', 'Mantén la pelvis sobre el banco. Lleva los talones hacia los glúteos y controla el descenso.'],
  ['Peso muerto rumano con barra', 'rdl', 8, 'barra', 'Flexiona un poco las rodillas. Lleva la cadera atrás con la barra pegada a las piernas. Para antes de redondear la espalda.'],
  ['Rumano con mancuernas', 'rdldb', 8, 'manc', 'Mancuernas pegadas a las piernas. Lleva la cadera atrás y para antes de redondear la espalda.'],
  ['Peso muerto convencional', 'deadlift', 8, 'barra', 'Barra sobre el medio pie y espalda firme. Empuja el suelo y termina de pie sin echarte atrás.'],
  ['Hip thrust en máquina', 'thrust', 9, 'maq', 'Apoya la parte alta de la espalda. Eleva la cadera y aprieta el glúteo arriba sin sacar las costillas.'],
  ['Puente de glúteos con carga', 'bridge', 9, 'barra', 'Tumbado, pies cerca de la cadera. Sube la cadera, aprieta el glúteo y baja despacio.'],
  ['Gemelo de pie en máquina', 'calfstand', 10, 'maq', 'Baja los talones hasta un estiramiento cómodo. Sube de puntillas y mantén un segundo sin rebotes.'],
  ['Gemelos en prensa', 'calfpress', 10, 'maq', 'Solo la punta del pie en la plataforma y rodillas casi estiradas. Empuja de puntillas y vuelve despacio.'],
  ['Gemelo sentado', 'calfseat', 10, 'maq', 'Empuja con la parte delantera del pie. Haz una pausa arriba y otra abajo sin rebotar.'],
  ['Crunch en polea alta', 'cablecrunch', 11, 'polea', 'De rodillas, acerca las costillas a la pelvis al soltar el aire. Mantén las caderas quietas.'],
  ['Crunch en máquina', 'machcrunch', 11, 'maq', 'Acerca las costillas a la pelvis al soltar el aire. Tira con el abdomen, no con los brazos.'],
  ['Crunch sobre colchoneta', 'crunch', 11, 'nada', 'Rodillas flexionadas. Despega los hombros enrollando el tronco y baja despacio sin tirar del cuello.'],
  ['Crunch inverso en banco', 'revcrunch', 11, 'nada', 'Tumbado boca arriba y con las rodillas flexionadas, enrolla un poco la pelvis y vuelve despacio sin impulso.'],
  ['Elevación de piernas colgado', 'legraise', 11, 'nada', 'Cuelga de la barra y sube las piernas sin balancearte. Baja despacio.'],
  ['Plancha', 'plank', 11, 'nada', 'Codos bajo los hombros y cuerpo en línea. Aprieta abdomen y glúteos. Cuenta segundos en lugar de repeticiones.'],
  ['Press Pallof en polea', 'pallof', 11, 'polea', 'De lado a la polea, empuja el agarre desde el pecho al frente. Pausa sin girarte y cambia de lado.'],
  ['Press Pallof con goma', 'pallof', 11, 'nada', 'De lado a la goma, empuja desde el pecho al frente. Pausa sin girarte y cambia de lado.'],
  ['Paseo del granjero', 'farmer', 12, 'manc', 'Camina erguido con una mancuerna o pesa rusa a cada lado. Si no hay espacio, marcha en el sitio.'],
  ['Bicicleta', 'bike', 12, 'nada', 'Ajusta el sillín para que la rodilla quede casi estirada abajo. Pedalea a un ritmo que te permita hablar.'],
  ['Cinta o paseo', 'walk', 12, 'nada', 'Camina erguido a un ritmo de conversación.'],
  ['Movilidad de cadera', 'mobility', 12, 'nada', 'Una rodilla en el suelo. Adelanta la cadera con suavidad hasta notar el estiramiento delante del muslo.'],
].map(([n, f, g, l, t]) => ({ n, f, g: GROUPS[g], l, t }));

const SL = 'https://www.strengthlog.com/';
const LINKS = {
  'Press de banca con barra': SL + 'bench-press/', 'Dominada neutra o asistida': SL + 'assisted-pull-up/', 'Press inclinado con mancuernas': 'https://www.acefitness.org/resources/everyone/exercise-library/25/incline-chest-press/',
  'Remo con pecho apoyado': SL + 'seated-machine-row/', 'Elevación lateral con mancuernas': SL + 'dumbbell-lateral-raise/', 'Curl inclinado con mancuernas': SL + 'incline-dumbbell-curl/', 'Extensión de tríceps con cuerda': SL + 'tricep-pushdown-with-rope/',
  'Sentadilla con barra': SL + 'squat/', 'Prensa de piernas': SL + 'leg-press/', 'Curl femoral sentado': SL + 'seated-leg-curl/', 'Extensión de cuádriceps': SL + 'leg-extension/', 'Gemelo de pie en máquina': SL + 'standing-calf-raise/', 'Crunch en polea alta': SL + 'cable-crunch/',
  'Press inclinado en máquina': 'https://www.muscleandstrength.com/exercises/hammer-strength-incline-bench-press', 'Press de hombros sentado': SL + 'seated-dumbbell-shoulder-press/', 'Press declinado en máquina': SL + 'machine-chest-press/', 'Cruces en polea': SL + 'standing-cable-chest-fly/', 'Tríceps por encima de la cabeza': SL + 'overhead-cable-triceps-extension/',
  'Jalón al pecho con agarre neutro': SL + 'lat-pulldown-with-neutral-grip/', 'Remo sentado en polea': SL + 'cable-close-grip-seated-row/', 'Jalón de brazos rectos': SL + 'straight-arm-lat-pulldown/', 'Apertura inversa en máquina': SL + 'reverse-machine-fly/', 'Curl de bíceps con barra Z': SL + 'ez-curl/', 'Curl martillo con mancuernas': SL + 'hammer-curl/', 'Press Pallof en polea': SL + 'pallof-press/',
  'Peso muerto rumano con barra': SL + 'romanian-deadlift/', 'Hip thrust en máquina': SL + 'hip-thrust-machine/', 'Zancada atrás con mancuernas': SL + 'reverse-dumbbell-lunge/', 'Curl femoral tumbado': SL + 'lying-leg-curl/', 'Gemelo sentado': SL + 'seated-calf-raise/', 'Crunch inverso en banco': 'https://www.acefitness.org/resources/everyone/exercise-library/76/reverse-crunch/', 'Paseo del granjero': SL + 'farmers-walk/'
};

const PLAN0 = (() => {
  const X = (id, n, sets, lo, hi, rest, alt, o = {}) => { const b = LIB.find(x => x.n === n); return { id, n, f: b.f, g: b.g, l: b.l, sets, lo, hi, rest, alt, tech: b.t, ...o }; };
  const B = { bas: 1 }, warm = (a, b, c) => [{ m: a, n: 'Cinta cómoda' }, { m: b, n: 'Preparación', t: c }];
  return {
    name: 'Fuerza y definición', start: '2027-01-04', days: [
      { id: 'lu', wd: 1, title: 'Torso y fuerza', min: 60, warm: warm('00-10', '10-16', 'Haz 8 giros suaves de hombro y 10 remos ligeros. Prepara la banca con 2 o 3 series progresivas.'),
        ex: [X('lu1', 'Press de banca con barra', 3, 5, 8, 150, 'Press de pecho en máquina', B), X('lu2', 'Dominada neutra o asistida', 3, 6, 10, 120, 'Jalón neutro al pecho', B), X('lu3', 'Press inclinado con mancuernas', 3, 8, 12, 90, 'Press inclinado en máquina', B), X('lu4', 'Remo con pecho apoyado', 3, 8, 12, 90, 'Remo sentado en polea', B), X('lu5', 'Elevación lateral con mancuernas', 2, 12, 20, 60, 'Elevación lateral en máquina'), X('lu6', 'Curl inclinado con mancuernas', 2, 10, 15, 60, 'Curl en polea baja'), X('lu7', 'Extensión de tríceps con cuerda', 2, 10, 15, 60, 'Extensión en polea con barra')],
        fin: 'Min 57-60. Camina suave y anota los kilos, repeticiones y reserva.', extra: 'Elige 10 min de bici suave o 2 × 12-20 de elevación lateral en máquina a RIR 2, con 60 s de pausa. Evita impulsarte.' },
      { id: 'ma', wd: 2, title: 'Pierna A y abdomen', min: 60, warm: warm('00-10', '10-16', 'Haz 8 sentadillas sin carga, 6 avances de rodilla por tobillo y 2 o 3 series progresivas de sentadilla.'),
        ex: [X('ma1', 'Sentadilla con barra', 3, 5, 8, 150, 'Sentadilla hack guiada', B), X('ma2', 'Prensa de piernas', 3, 10, 12, 120, 'Sentadilla en máquina pendular', B), X('ma3', 'Curl femoral sentado', 3, 10, 15, 90, 'Curl femoral tumbado'), X('ma4', 'Extensión de cuádriceps', 2, 12, 15, 75, 'Extensión unilateral en la misma máquina'), X('ma5', 'Gemelo de pie en máquina', 3, 10, 15, 60, 'Gemelos en prensa'), X('ma6', 'Crunch en polea alta', 3, 10, 15, 60, 'Crunch en máquina')],
        fin: 'Min 57-60. Camina suave y anota los kilos, repeticiones y reserva.', extra: '8 min de movilidad. Alterna 2 vueltas de 1 min por lado de tobillo a la pared y 1 min por lado de estiramiento suave de cadera.' },
      { id: 'mi', wd: 3, title: 'Pecho, hombro y tríceps', min: 60, warm: warm('00-08', '08-14', 'Haz 8 deslizamientos de brazos por la pared y 2 o 3 series progresivas del primer press.'),
        ex: [X('mi1', 'Press inclinado en máquina', 3, 6, 10, 120, 'Press inclinado con mancuernas', B), X('mi2', 'Press de hombros sentado', 3, 8, 12, 120, 'Press de hombro en máquina', B), X('mi3', 'Press declinado en máquina', 2, 8, 12, 90, 'Press horizontal en máquina', B), X('mi4', 'Cruces en polea', 2, 12, 15, 60, 'Aperturas en máquina'), X('mi5', 'Elevación lateral con mancuernas', 3, 12, 20, 60, 'Elevación lateral en máquina', { tech: 'Eleva los brazos hacia los lados con el codo algo doblado. Baja despacio y sin encoger los hombros.' }), X('mi6', 'Tríceps por encima de la cabeza', 2, 10, 15, 75, 'Extensión de tríceps en máquina'), X('mi7', 'Extensión de tríceps con cuerda', 2, 10, 15, 60, 'Extensión en polea con barra', { tech: 'Mantén los brazos cerca de las costillas. Extiende los codos y separa ligeramente las puntas de la cuerda.' })],
        fin: 'Min 51-57. Semanas 1 y 2, pedaleo cómodo. Después, 6 vueltas de 20 s vivos (7/10) y 40 s suaves. Sin esprintar. Min 57-60. Camina suave y anota tus marcas.', iv: { n: 'Bici por intervalos', from: 3, rounds: 6, steps: [['Vivo, 7 de 10', 20, 'bike'], ['Suave', 40, 'bike']] }, extra: '8 min de pedaleo muy fácil tras el bloque de bicicleta. Si vas justo de tiempo, acaba a los 60 min.' },
      { id: 'ju', wd: 4, title: 'Espalda, bíceps y abdomen', min: 60, warm: warm('00-10', '10-16', 'Haz 8 retracciones de omóplatos y 2 o 3 series ligeras de jalón, subiendo el peso poco a poco.'),
        ex: [X('ju1', 'Jalón al pecho con agarre neutro', 3, 6, 10, 120, 'Dominada asistida neutra', B), X('ju2', 'Remo sentado en polea', 3, 8, 12, 105, 'Remo con pecho apoyado', B), X('ju3', 'Jalón de brazos rectos', 2, 12, 15, 75, 'Pullover en máquina'), X('ju4', 'Apertura inversa en máquina', 3, 12, 20, 60, 'Pájaros con mancuernas y pecho apoyado'), X('ju5', 'Curl de bíceps con barra Z', 3, 8, 12, 75, 'Curl de bíceps en polea'), X('ju6', 'Curl martillo con mancuernas', 2, 10, 15, 60, 'Curl martillo con cuerda'), X('ju7', 'Press Pallof en polea', 2, 10, 12, 60, 'Press Pallof con goma', { side: 1 })],
        fin: 'Min 57-60. Camina suave y anota los kilos, repeticiones y reserva. Haz el Pallof a ambos lados.', extra: 'Elige 10 min de paseo o 2 × 12-20 de tirón a la cara con cuerda a RIR 2, con 60 s de pausa. Lleva la cuerda a la frente abriendo las manos.' },
      { id: 'vi', wd: 5, title: 'Pierna B y abdomen', min: 60, warm: warm('00-10', '10-16', 'Practica 8 bisagras de cadera sin peso. Después haz 2 o 3 series progresivas del rumano.'),
        ex: [X('vi1', 'Peso muerto rumano con barra', 3, 6, 10, 150, 'Rumano con mancuernas', B), X('vi2', 'Hip thrust en máquina', 3, 8, 12, 120, 'Puente de glúteos con carga', B), X('vi3', 'Zancada atrás con mancuernas', 3, 8, 10, 90, 'Zancada estática con apoyo', { side: 1, bas: 1 }), X('vi4', 'Curl femoral tumbado', 2, 10, 15, 75, 'Curl femoral sentado'), X('vi5', 'Gemelo sentado', 3, 12, 20, 60, 'Gemelo de pie en máquina'), X('vi6', 'Crunch inverso en banco', 2, 10, 15, 60, 'Crunch sobre colchoneta')],
        fin: 'Min 57-60. Camina suave y anota los kilos, repeticiones y reserva.', extra: '8-10 min de paseo llano. Si quieres hacer el circuito del sábado, termina hoy sin trabajo extra de piernas.' },
      { id: 'sa', wd: 6, title: 'Circuito funcional o cardio suave', free: 1, opts: [
        { n: 'Sábado fácil', min: '30-40 min', f: 'walk', t: 'Elige esta sesión las dos primeras semanas y también cuando acabes el viernes con las piernas cargadas.', steps: ['25-35 min de bici o cinta a un ritmo que te permita hablar', '5 min de movilidad de cadera y hombros'] },
        { n: 'Sábado funcional', min: '50 min', f: 'farmer', t: 'Desde la semana 3 y si recuperas bien. Mantén un esfuerzo de 6-7 sobre 10. Evita convertir el circuito en una competición.', steps: ['00-10 · Camina en la cinta para entrar en calor', '10-15 · Ajusta la bici, despeja el recorrido y ensaya sin carga', '15-27 · Circuito de 12 min: las tres estaciones, cuatro veces', '27-45 · Pedalea a un ritmo que te permita conversar sin jadear', '45-50 · Camina suave y anota cuántas vueltas hiciste con buena técnica'],
          note: 'Descansa lo que queda de cada minuto, al menos 15 s. Si te falta aire o se rompe la técnica, baja carga o repeticiones. Puedes saltarte la siguiente estación.',
          iv: { n: 'Circuito de 12 minutos', rounds: 4, steps: [['Bicicleta a ritmo vivo', 35, 'bike'], ['Descansa y ve a por las pesas', 25], ['Paseo del granjero', 30, 'farmer'], ['Descansa y ve al soporte', 30], ['Flexión inclinada, 6-10', 40, 'pushupinc'], ['Descansa y vuelve a la bici', 20]] } }] },
      { id: 'do', wd: 0, title: 'Descanso o paseo y movilidad', free: 1, opts: [{ n: 'Domingo fácil', min: '0-30 min', f: 'mobility', t: 'Descansa o muévete suave. El lunes debes llegar fresco.', steps: ['Camina 20 min', 'Movilidad, vuelta 1: 1 min por tobillo, 1 min de rotación torácica por lado y 1 min de círculos suaves de hombros', 'Movilidad, vuelta 2: lo mismo'] }] },
    ],
    phases: [
      { a: 1, b: 1, n: 'Calibra las cargas', t: 'Dos series por ejercicio. Deja 3 repeticiones en reserva. El miércoles pedalea suave y elige el sábado fácil.', s: 1, rir: '3' },
      { a: 2, b: 2, n: 'Amplía los básicos', t: 'Tres series en los dos primeros ejercicios del día y dos en los demás. Deja 2-3 en reserva. Mantén la bici suave.', s: 2, rir: '2-3' },
      { a: 3, b: 5, n: 'Semana completa', t: 'Haz las series de las fichas. Deja 2 en los básicos y abdomen, 1-2 en aislamientos. Introduce el circuito si recuperas bien.' },
      { a: 6, b: 6, n: 'Revisa el cansancio', t: 'Si rindes y duermes bien, sigue igual. Con fatiga acumulada, haz menos series esta semana y deja 4 en reserva.' },
      { a: 7, b: 11, n: 'Consolida las marcas', t: 'Mismo plan que en semanas 3-5. Aumenta repeticiones antes de subir la carga. El último aislamiento puede quedar a 1 del fallo.' },
      { a: 12, b: 12, n: 'Compara resultados', t: 'Compara banca, dominadas, sentadilla y rumano a igual técnica y esfuerzo. Mide cintura y revisa fotos. Evita probar máximos.' },
      { a: 13, b: 14, n: 'Recupera y estabiliza', t: 'Conserva los ejercicios y come a mantenimiento estimado si ya has perdido grasa. Si hay fatiga, aplica una semana de descarga.' },
      { a: 15, b: 24, n: 'Segundo bloque', t: 'Conserva los básicos. Sustituye solo accesorios que molesten o se hayan estancado. Empieza los nuevos a 3 en reserva y vuelve a 2.' },
      { a: 25, b: 26, n: 'Revisión de los seis meses', t: 'Repite las pruebas de la semana 12 y elige la siguiente fase según cintura, recuperación y marcas.' }],
  };
})();

const GUIDE = [
  ['Qué significa 3 × 5-8 a RIR 2', 'Haz tres series de cinco a ocho repeticiones. Al final de cada una deberías poder hacer dos repeticiones más con la misma técnica. RIR son las repeticiones que dejas en reserva.'],
  ['Entra en calor sin cansarte', 'Camina a ritmo de conversación y haz la preparación de la ficha. Para el primer ejercicio prueba 8 repeticiones muy fáciles, 5 intermedias y, si hace falta, 2 o 3 más cerca del peso de trabajo. Estas series no cuentan.'],
  ['Encuentra tu carga del día', 'Empieza por el mínimo del rango y observa cuántas repeticiones buenas quedarían. Si no llegas al mínimo o fuerzas la técnica, baja un 5-10 %. Si sobran muchas, sube el escalón más pequeño. En dominadas, pide más ayuda si te falta fuerza.'],
  ['Cuándo subir de peso', 'Sube solo si completas el máximo en todas las series dos veces seguidas con igual técnica y reserva. En dominadas asistidas, progresar significa quitar un poco de ayuda. Anota el peso por mancuerna y el peso total en barra. La app hace esta cuenta por ti.'],
  ['Cómo hacer la semana de descarga', 'Durante 5-7 días pasa de 3 series a 2 y de 2 a 1. Deja 4 repeticiones en reserva. Quita los extras, el circuito y los intervalos. Si sigues fatigado, no subas la carga al volver. Puedes activarla en Ajustes.'],
  ['Si quieres mantener los 15 minutos de cinta', 'Usa 5-7 minutos extra o, si necesitas acabar en una hora, recorta el último accesorio o la bici del miércoles. Mantén las pausas de los básicos. En ejercicios por lado, descansa tras completar ambos.'],
  ['Cuando te falta tiempo o te pierdes un día', 'Conserva el calentamiento y los ejercicios principales. Recorta primero los extras, después el cardio final o el último accesorio. Si faltas, sigue la secuencia en tu próxima visita sin juntar dos sesiones. Puedes ocupar el sábado con el día pendiente.'],
  ['Cuando te sobra tiempo', 'Desde la semana 3, elige como máximo dos extras por semana. Si bajan las marcas en dos sesiones comparables y descansas peor, prueba la descarga. Busca al menos 7 h de sueño. Si aparece dolor agudo, para el ejercicio.'],
  ['Cuando vuelvas a dar clases de buceo', 'Como margen prudente, separa al menos 24 h el ejercicio vigoroso antes y después de las inmersiones. Si encadenas jornadas de buceo, reordena o reduce las sesiones duras y revisa tu gasto. El perfil de la inmersión también importa.'],
];
const SOURCES = [['ACSM, recomendaciones de fuerza de 2026', 'https://acsm.org/resistance-training-guidelines-update-2026/'], ['Pelland y cols., volumen por músculo', 'https://pubmed.ncbi.nlm.nih.gov/41343037/'], ['Schumann y cols., cardio y musculación', 'https://pubmed.ncbi.nlm.nih.gov/34757594/'], ['Divers Alert Network, ejercicio e inmersión', 'https://dan.org/alert-diver/article/exercise-and-decompression-risk/'], ['CDC, duración del sueño', 'https://www.cdc.gov/sleep/about/index.html']];
const REFS = [['Banca', 'Press de banca con barra'], ['Dominadas', 'Dominada neutra o asistida'], ['Sentadilla', 'Sentadilla con barra'], ['Rumano', 'Peso muerto rumano con barra']];
if (typeof module !== 'undefined') module.exports = { PLAN0, LIB, LINKS, GUIDE, LOADS, GROUPS };
