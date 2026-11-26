(() => {
const tasks = [
  ["0", "Aprender a jugar al póker Five Card Draw"],
  ["1", "Aprender los fundamentos básicos"],
  ["1.1", "Comprender cómo se desarrolla una mano completa"],
  ["1.1.1", "Consultar un ejemplo explicado de una mano completa"],
  ["1.1.1.1", "Consultar el ejemplo con una persona que conozca el juego"],
  ["1.1.1.2", "Observar el ejemplo en un video explicativo"],
  ["1.1.1.3", "Revisar el ejemplo en un material de consulta"],
  ["1.1.2", "Identificar el reparto inicial de cinco cartas cerradas por jugador"],
  ["1.1.3", "Seguir la primera ronda de turnos"],
  ["1.1.3.1", "Identificar a quién le corresponde actuar"],
  ["1.1.3.2", "Reconocer la acción del jugador observado"],
  ["1.1.3.2.1", "Identificar un pase"],
  ["1.1.3.2.2", "Identificar una apuesta"],
  ["1.1.3.2.3", "Identificar una igualación"],
  ["1.1.3.2.4", "Identificar una subida"],
  ["1.1.3.2.5", "Identificar un retiro"],
  ["1.1.3.3", "Identificar cuándo termina la ronda"],
  ["1.1.4", "Reconocer lo que ocurre durante el descarte"],
  ["1.1.4.1", "Identificar qué jugadores conservan sus cinco cartas"],
  ["1.1.4.2", "Contar cuántas cartas descarta cada jugador que cambia alguna"],
  ["1.1.4.3", "Comprobar que la cantidad de reemplazos coincida con la cantidad descartada"],
  ["1.1.5", "Seguir la segunda ronda mediante el procedimiento de 1.1.3"],
  ["1.1.6", "Explicar cómo termina la mano"],
  ["1.1.6.1", "Identificar al ganador por retiro de los demás jugadores"],
  ["1.1.6.2", "Interpretar el resultado de las manos reveladas"],
  ["1.1.6.2.1", "Identificar las manos reveladas"],
  ["1.1.6.2.2", "Seguir la comparación explicada en el ejemplo"],
  ["1.1.6.2.3", "Señalar la mano ganadora"],
  ["1.1.6.2.4", "Indicar el empate entre las manos de mayor valor"],
  ["1.1.6.3", "Comprobar el resultado del jugador observado"],
  ["1.1.6.3.1", "Indicar que ganó la mano"],
  ["1.1.6.3.2", "Indicar que perdió en la comparación"],
  ["1.1.6.3.3", "Indicar que empató en el primer lugar"],
  ["1.1.6.3.4", "Indicar que se retiró de la mano"],
  ["1.1.6.4", "Explicar el motivo del resultado observado"],
  ["1.2", "Determinar el valor de las manos"],
  ["1.2.1", "Leer el valor de cada carta"],
  ["1.2.2", "Identificar el palo de cada carta mediante su símbolo"],
  ["1.2.3", "Clasificar una mano"],
  ["1.2.3.1", "Buscar cartas del mismo valor"],
  ["1.2.3.2", "Comprobar si hay valores consecutivos"],
  ["1.2.3.3", "Comprobar si las cinco cartas son del mismo palo"],
  ["1.2.3.4", "Señalar las cartas que forman la combinación"],
  ["1.2.3.5", "Nombrar la jugada"],
  ["1.2.4", "Comparar dos manos"],
  ["1.2.4.1", "Identificar el tipo de jugada de cada mano"],
  ["1.2.4.2", "Comparar jugadas de distinto tipo"],
  ["1.2.4.2.1", "Ubicar cada jugada en la tabla de jerarquía"],
  ["1.2.4.2.2", "Comparar la posición de ambas jugadas en la tabla"],
  ["1.2.4.3", "Desempatar jugadas del mismo tipo"],
  ["1.2.4.3.1", "Consultar el criterio de desempate aplicable"],
  ["1.2.4.3.2", "Comparar los valores que indica el criterio"],
  ["1.2.4.3.3", "Comparar las cartas adicionales de desempate"],
  ["1.2.4.4", "Señalar la mano de mayor valor"],
  ["1.2.4.5", "Indicar el empate"],
  ["1.3", "Explicar una decisión de descarte observada"],
  ["1.3.1", "Identificar la jugada inicial del participante"],
  ["1.3.2", "Describir la decisión observada"],
  ["1.3.2.1", "Indicar que el participante conservó sus cinco cartas"],
  ["1.3.2.2", "Señalar las cartas que conservó al realizar el descarte"],
  ["1.3.2.3", "Señalar las cartas que descartó"],
  ["1.3.3", "Formular una alternativa válida para ese turno"],
  ["1.3.4", "Comparar la decisión observada con la alternativa"],
  ["1.3.4.1", "Explicar qué se mantendría con cada opción"],
  ["1.3.4.2", "Explicar qué se intentaría mejorar con cada opción"],
  ["1.3.5", "Contrastar su explicación con la referencia consultada"],
  ["2", "Practicar jugadas de Five Card Draw"],
  ["2.1", "Analizar la situación del turno"],
  ["2.1.1", "Revisar el contexto actual de la ronda"],
  ["2.1.2", "Observar las acciones previas de los oponentes"],
  ["2.1.2.1", "Identificar las acciones de apuesta que pudo observar"],
  ["2.1.2.2", "Contar las cartas descartadas por cada oponente"],
  ["2.1.3", "Examinar las cinco cartas propias"],
  ["2.1.3.1", "Clasificar la mano mediante el procedimiento de 1.2.3"],
  ["2.1.3.2", "Señalar las cartas que forman la combinación"],
  ["2.1.3.3", "Identificar las cartas que podría cambiar sin perder su combinación"],
  ["2.1.3.4", "Reconocer proyectos de mejora en su mano"],
  ["2.1.3.4.1", "Detectar un proyecto de escalera"],
  ["2.1.3.4.2", "Detectar un proyecto de color"],
  ["2.1.4", "Identificar la fase del turno actual"],
  ["2.2", "Evaluar la próxima jugada"],
  ["2.2.1", "Plantear opciones válidas de jugada"],
  ["2.2.1.1", "Formular un descarte que mantenga la combinación formada"],
  ["2.2.1.2", "Formular un descarte para intentar completar una escalera"],
  ["2.2.1.3", "Formular un descarte para intentar completar un color"],
  ["2.2.1.4", "Formular un descarte que conserve la carta de mayor valor"],
  ["2.2.1.5", "Formular el retiro como opción del turno"],
  ["2.2.1.6", "Formular la opción de conservar las cinco cartas"],
  ["2.2.1.7", "Enumerar las demás acciones permitidas de la ronda de apuestas"],
  ["2.2.2", "Comparar las consecuencias de las opciones planteadas"],
  ["2.2.3", "Solicitar orientación sobre la jugada"],
  ["2.2.4", "Seleccionar una opción"],
  ["2.2.5", "Justificar la elección"],
  ["2.3", "Ejecutar la decisión del turno"],
  ["2.3.1", "Ejecutar la acción elegida en una ronda de apuestas"],
  ["2.3.1.1", "Pasar el turno"],
  ["2.3.1.2", "Apostar en la ronda"],
  ["2.3.1.3", "Igualar la apuesta"],
  ["2.3.1.4", "Subir la apuesta"],
  ["2.3.1.5", "Retirarse de la mano"],
  ["2.3.2", "Ejecutar la decisión de descarte"],
  ["2.3.2.1", "Conservar las cinco cartas"],
  ["2.3.2.2", "Descartar las cartas seleccionadas"],
  ["2.3.2.3", "Recibir las cartas de reemplazo"],
  ["2.3.3", "Clasificar la mano posterior al descarte mediante 1.2.3"],
  ["2.3.4", "Ejecutar la acción de la ronda final mediante 2.3.1"],
  ["2.4", "Evaluar el resultado de la jugada"],
  ["2.4.1", "Identificar la jugada de la mano final"],
  ["2.4.2", "Comparar la mano final con la inicial"],
  ["2.4.3", "Revisar la retroalimentación de la jugada"],
  ["2.4.4", "Valorar la decisión según la información disponible al elegirla"],
  ["2.4.5", "Definir los aciertos que mantendría"],
  ["2.4.6", "Definir los ajustes para una mano similar"]
];

const plans = {
  "0": [
    "Realizar 1 y después 2.",
    "Si surge una duda durante la práctica, volver a la subtarea de 1 que la resuelve. Retomar 2 desde la decisión pendiente."
  ],
  "1": ["Realizar 1.1, 1.2 y 1.3 en ese orden."],
  "1.1": [
    "Realizar 1.1.1, 1.1.2 y 1.1.3.",
    "Si la mano continúa tras la primera ronda, realizar 1.1.4 y luego 1.1.5.",
    "Cuando termine la mano, realizar 1.1.6."
  ],
  "1.1.1": [
    "Elegir una fuente disponible: 1.1.1.1, 1.1.1.2 o 1.1.1.3.",
    "Consultar otra fuente si el ejemplo elegido deja una duda sobre cómo se desarrolla la mano."
  ],
  "1.1.3": [
    "Para cada turno que muestra el ejemplo, realizar 1.1.3.1 y luego 1.1.3.2.",
    "Finalizar al identificar el cierre de la ronda en 1.1.3.3."
  ],
  "1.1.3.2": [
    "Aplicar la subtarea que corresponde a la acción mostrada: 1.1.3.2.1 para un pase, 1.1.3.2.2 para una apuesta, 1.1.3.2.3 para una igualación, 1.1.3.2.4 para una subida o 1.1.3.2.5 para un retiro."
  ],
  "1.1.4": [
    "Realizar 1.1.4.1 para quienes mantienen su mano.",
    "Para cada jugador que descarta, realizar 1.1.4.2 y después 1.1.4.3 cuando el ejemplo permita observar el cambio."
  ],
  "1.1.6": [
    "Si queda un solo jugador activo, realizar 1.1.6.1. Si el resultado se determina revelando varias manos, realizar 1.1.6.2.",
    "En ambos casos, realizar 1.1.6.3 y terminar con 1.1.6.4."
  ],
  "1.1.6.2": [
    "Realizar 1.1.6.2.1 y después 1.1.6.2.2.",
    "Si una mano supera a todas las demás, realizar 1.1.6.2.3. Si varias comparten el mayor valor, realizar 1.1.6.2.4."
  ],
  "1.1.6.3": [
    "Si el jugador observado se retiró, realizar 1.1.6.3.4.",
    "Si siguió en la mano, elegir 1.1.6.3.1 cuando ganó, 1.1.6.3.2 cuando quedó por debajo de la mejor mano o 1.1.6.3.3 cuando compartió el mayor valor."
  ],
  "1.2": [
    "Realizar 1.2.1 y 1.2.2 para obtener los datos de las cartas.",
    "Clasificar cada mano mediante 1.2.3. Si el ejercicio presenta dos manos, compararlas mediante 1.2.4."
  ],
  "1.2.3": [
    "Aplicar las comprobaciones de 1.2.3.1 a 1.2.3.3 que sean pertinentes para la mano.",
    "Si se identifica una combinación, realizar 1.2.3.4. Finalizar con 1.2.3.5, incluida carta alta cuando corresponda."
  ],
  "1.2.4": [
    "Realizar 1.2.4.1. Si las jugadas son de distinto tipo, realizar 1.2.4.2. Si son del mismo tipo, realizar 1.2.4.3.",
    "Según la comparación, señalar la mano superior con 1.2.4.4 o indicar el empate con 1.2.4.5."
  ],
  "1.2.4.2": ["Realizar 1.2.4.2.1 y después 1.2.4.2.2."],
  "1.2.4.3": [
    "Realizar 1.2.4.3.1 y después 1.2.4.3.2.",
    "Si los valores principales coinciden, realizar 1.2.4.3.3 únicamente cuando el criterio de la jugada contemple cartas adicionales."
  ],
  "1.3": [
    "Realizar 1.3.1, 1.3.2, 1.3.3 y 1.3.4 en ese orden.",
    "Si la fuente explica el motivo de la decisión observada, realizar 1.3.5."
  ],
  "1.3.2": [
    "Si el jugador mantuvo sus cinco cartas, realizar 1.3.2.1.",
    "Si realizó un descarte, realizar 1.3.2.2 y 1.3.2.3 a partir de lo que se muestra."
  ],
  "1.3.4": ["Realizar 1.3.4.1 y 1.3.4.2 para cada opción."],
  "2": [
    "En cada turno propio, realizar 2.1, 2.2 y 2.3.",
    "Si la mano continúa y vuelve a corresponderle actuar, repetir el ciclo. Si la mano termina o el aprendiz se retira, realizar 2.4 con la información disponible."
  ],
  "2.1": [
    "Realizar 2.1.1 y 2.1.4 para ubicar el turno.",
    "Realizar 2.1.2 cuando haya acciones previas observables. Después, realizar 2.1.3."
  ],
  "2.1.2": [
    "Si el ejemplo muestra una acción previa de apuesta, realizar 2.1.2.1.",
    "Si está disponible el número de cartas que cambió otro jugador, realizar 2.1.2.2. Aplicar las dos subtareas cuando se conozcan ambos datos."
  ],
  "2.1.3": [
    "Realizar 2.1.3.1. Si tiene una combinación, realizar 2.1.3.2.",
    "Cuando vaya a evaluar un descarte, aplicar 2.1.3.3 si tiene una combinación que puede conservar. Aplicar 2.1.3.4 cuando sea pertinente buscar una mejora."
  ],
  "2.1.3.4": [
    "Aplicar 2.1.3.4.1 para comprobar un posible proyecto de escalera. Aplicar 2.1.3.4.2 para comprobar un posible proyecto de color.",
    "Revisar ambos proyectos cuando los valores y los palos de la mano lo permitan."
  ],
  "2.2": [
    "Realizar 2.2.1. Si hay varias opciones, compararlas en 2.2.2.",
    "Si queda una duda, realizar 2.2.3 y revisar las opciones antes de continuar.",
    "Realizar 2.2.4. En la práctica guiada, justificar la elección en 2.2.5 antes de ejecutarla."
  ],
  "2.2.1": [
    "En la fase de descarte, formular las alternativas aplicables. Usar 2.2.1.1 si tiene una combinación que puede mantener. Aplicar 2.2.1.2 o 2.2.1.3 según los proyectos de 2.1.3.4. Valorar 2.2.1.4 para construir una opción alrededor de su carta alta. Incluir 2.2.1.6 si conservar la mano completa está permitido.",
    "En una ronda de apuestas, considerar 2.2.1.5 si retirarse es una acción disponible y enumerar las demás acciones permitidas mediante 2.2.1.7.",
    "Conservar para la comparación las opciones compatibles con las reglas del ejercicio."
  ],
  "2.3": [
    "En la primera ronda de apuestas, realizar 2.3.1.",
    "En el turno de descarte, realizar 2.3.2. Si recibe reemplazos, realizar 2.3.3.",
    "En la ronda final, realizar 2.3.4. Si se retira o la mano termina, pasar a 2.4."
  ],
  "2.3.1": [
    "Ejecutar solo la acción elegida: 2.3.1.1 si pasa, 2.3.1.2 si apuesta, 2.3.1.3 si iguala, 2.3.1.4 si sube o 2.3.1.5 si se retira."
  ],
  "2.3.2": [
    "Si decidió conservar la mano, realizar 2.3.2.1.",
    "Si decidió cambiar cartas, realizar 2.3.2.2 y esperar los reemplazos para realizar 2.3.2.3."
  ],
  "2.4": [
    "Si hay una mano final disponible, realizar 2.4.1 y después 2.4.2.",
    "Si la práctica incluye retroalimentación, realizar 2.4.3. Después, valorarla junto con la información disponible antes de decidir mediante 2.4.4.",
    "Terminar identificando los aciertos en 2.4.5 y los ajustes en 2.4.6."
  ]
};

globalThis.HTA = { tasks, plans };
})();
