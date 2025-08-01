// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
  { text: "Yo tengo unas ganas de verte cerquita", time: 8 },
  { text: "Pa' ver si mañana por fin me las quitas", time: 13 },
  { text: "En mi camino ya no hay dolor", time: 19 },
  { text: "De que tu alma vino pa' sacarme del shock", time: 20 },
  { text: "Contigo se me avanza más veloz el reloj", time: 22 },
  { text: "Alejándome de malas vibras llenas de esmog, oh", time: 25 },
  { text: "Me das locura y aventura, llevándome al infinito", time: 30 },
  { text: "Bajándome las alturas de un ego que no necesito", time: 32 },
  { text: "Nuestra unión lleva un ritmo único y recito", time: 36 },
  { text: "Ya que en estos días seguir la normalidad es delito", time: 38 },
  { text: "Y la verdad es que contigo soy mejor que ayer", time: 40 },
  { text: "Flotando juntos vamos sobre normas y leyes", time: 44 },
  { text: "Solo que el curso natural nos enseñé", time: 49 },
  { text: "No hay razón que me aleje de tu soul", time: 51 },
  { text: "Que se eleve nuestro flow por el Everest", time: 53 },
  { text: "Será tu voz que me dio el despegue al sol", time: 57 },
  { text: "Contigo forever, sin ti, juro que never, no", time: 59 },
  { text: "Yo tengo unas ganas de verte cerquita", time: 62 },
  { text: "Pa' ver si mañana por fin me las quitas", time: 67 },
  { text: "Si no me las quitas, te las quito", time: 73 },
  { text: "Tú tiene' eso que yo necesito", time: 75 },
  { text: "No es solo tu cuerpo, es tu flow bendito", time: 78 },
  { text: "Aunque tocarte es casi que un delito", time: 81 },
  { text: "Y me gustas más que todas las personas", time: 84 },
  { text: "No sé qué tenemos, pero creo que funciona", time: 87 },
  { text: "Se siente bien eso que tú me proporcionas", time: 89 },
  { text: "Estírame, hasta que me beses las neuronas", time: 92 },
  { text: "Yo sé lo que te gusta de mí", time: 95 },
  { text: "Pero no puedes tocarla", time: 97 },
  { text: "Lo que más te gusta de mí-í-í", time: 100 },
  { text: "Sí que sabes aprovecharla", time: 102 },
  { text: "Aunque mi pasado fue muy triste y el futuro no lo sé", time: 106 },
  { text: "A la vida quiero agradecer", time: 110 },
  { text: "Por haberme enviado este hermoso presente", time: 112 },
  { text: "Y lo digo por usted", time: 114 },
  { text: "Y es que, ay, ay, ay, ay, ay", time: 117 },
  { text: "La nena rompe límites si hablamos de style", time: 120 },
  { text: "Hiciste que del otro amor de na' recapacite, yeh", time: 122 },
  { text: "Contigo resucité", time: 126 },
  { text: "Tuvimos que decir nada", time: 127 },
  { text: "Para que nuestras miradas hablaran", time: 128 },
  { text: "Como si una ola de calor me abrazará", time: 131 },
  { text: "Gracias, nena, por traerme inspiración", time: 135 },
  { text: "Y ahora quiero aprender como Einstein", time: 138 },
  { text: "Pero lo prendí como Marley", time: 140 },
  { text: "Y ella se puso a reír al mirarme", time: 143 },
  { text: "Me dijo: \"¿vas a convidarme para soltarme?\"", time: 136 },
  { text: "Y ahora se quiere meter al cypher", time: 149 },
  { text: "Bien apega'ita a la pared, the spider", time: 151 },
  { text: "Baila, mami, como si el mundo fuera a acabarse", time: 153 },
  { text: "No hay tiempo que perder", time: 157 },
  { text: "Yo tengo unas ganas de verte cerquita", time: 160 },
  { text: "Pa' ver si mañana por fin me las quitas", time: 165 },
  { text: "Yo tengo unas ganas de verte cerquita", time: 270 },
  { text: "Pa' ver si mañana por fin me las quitas", time: 177 },
];



// Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 6
  );

  if (currentLine) {
    // Calcula la opacidad basada en el tiempo en la línea actual
    var fadeInDuration = 0.1; // Duración del efecto de aparición en segundos
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    // Aplica el efecto de aparición
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    // Restablece la opacidad y el contenido si no hay una línea actual
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 1000);

//funcion titulo
// Función para ocultar el título después de 216 segundos
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation =
    "fadeOut 3s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000); // Espera 3 segundos antes de ocultar completamente
}

// Llama a la función después de 216 segundos (216,000 milisegundos)
setTimeout(ocultarTitulo, 216000);