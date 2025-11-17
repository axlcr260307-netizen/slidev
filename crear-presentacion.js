const PptxGenJS = require("pptxgenjs");

// Crear nueva presentación
const pres = new PptxGenJS();

// Configurar tamaño de diapositiva (16:9)
pres.layout = "LAYOUT_16x9";
pres.author = "Lenguaje Digital";
pres.title = "Lenguaje Digital: Emojis, Memes y Nuevas Formas de Expresión";

// ============================================
// DIAPOSITIVA 1: PORTADA
// ============================================
let slide1 = pres.addSlide();
slide1.background = { fill: "4A90E2" };

// Título principal con efecto degradado
slide1.addText("💬 LENGUAJE DIGITAL 🌐", {
  x: 0.5,
  y: 1.5,
  w: 9,
  h: 1.5,
  fontSize: 54,
  bold: true,
  color: "FFFFFF",
  align: "center",
  fontFace: "Arial"
});

slide1.addText("Emojis, Memes y Nuevas Formas de Expresión", {
  x: 1,
  y: 3.2,
  w: 8,
  h: 0.8,
  fontSize: 32,
  color: "FFE66D",
  align: "center",
  fontFace: "Arial"
});

slide1.addText("😊 🎨 📱 💡 🚀", {
  x: 1,
  y: 4.3,
  w: 8,
  h: 0.6,
  fontSize: 48,
  align: "center"
});

// ============================================
// DIAPOSITIVA 2: INTRODUCCIÓN
// ============================================
let slide2 = pres.addSlide();
slide2.background = { fill: "F5F5F5" };

// Título
slide2.addText("📖 Introducción", {
  x: 0.5,
  y: 0.4,
  w: 9,
  h: 0.7,
  fontSize: 40,
  bold: true,
  color: "2C3E50",
  fontFace: "Arial"
});

// Línea decorativa
slide2.addShape(pres.ShapeType.rect, {
  x: 0.5,
  y: 1.2,
  w: 9,
  h: 0.05,
  fill: { color: "E74C3C" }
});

// Contenido
slide2.addText([
  { text: "El lenguaje digital ", options: { fontSize: 20, color: "34495E" } },
  { text: "ha transformado ", options: { fontSize: 20, color: "E74C3C", bold: true } },
  { text: "la manera en que las personas se comunican.\n\n", options: { fontSize: 20, color: "34495E" } },
  { text: "Hoy, además de palabras, usamos:\n", options: { fontSize: 20, color: "34495E" } },
  { text: "• Emojis 😊\n", options: { fontSize: 18, color: "3498DB" } },
  { text: "• Memes 🎭\n", options: { fontSize: 18, color: "9B59B6" } },
  { text: "• Stickers 🎨\n", options: { fontSize: 18, color: "E67E22" } },
  { text: "• GIFs 🎬\n", options: { fontSize: 18, color: "1ABC9C" } },
  { text: "• Abreviaciones 💬\n\n", options: { fontSize: 18, color: "F39C12" } },
  { text: "Estas herramientas se han convertido en un ", options: { fontSize: 20, color: "34495E" } },
  { text: "complemento esencial ", options: { fontSize: 20, color: "E74C3C", bold: true } },
  { text: "del lenguaje escrito en la era digital.", options: { fontSize: 20, color: "34495E" } }
], {
  x: 0.8,
  y: 1.5,
  w: 8.4,
  h: 4,
  fontSize: 20,
  fontFace: "Arial",
  valign: "top"
});

// ============================================
// DIAPOSITIVA 3: ¿QUÉ ES EL LENGUAJE DIGITAL?
// ============================================
let slide3 = pres.addSlide();
slide3.background = { fill: "52C234" };

slide3.addText("🌐 ¿Qué es el Lenguaje Digital?", {
  x: 0.5,
  y: 0.4,
  w: 9,
  h: 0.7,
  fontSize: 40,
  bold: true,
  color: "FFFFFF",
  fontFace: "Arial"
});

// Caja de contenido con fondo blanco
slide3.addShape(pres.ShapeType.roundRect, {
  x: 1,
  y: 1.5,
  w: 8,
  h: 3.8,
  fill: { color: "FFFFFF" },
  line: { color: "2ECC71", width: 3 }
});

slide3.addText([
  { text: "Es la forma de comunicación que surge en ", options: { fontSize: 22, color: "2C3E50" } },
  { text: "plataformas digitales ", options: { fontSize: 22, color: "27AE60", bold: true } },
  { text: "como:\n\n", options: { fontSize: 22, color: "2C3E50" } },
  { text: "📱 Redes sociales\n", options: { fontSize: 20, color: "3498DB" } },
  { text: "💬 Chats y mensajería\n", options: { fontSize: 20, color: "9B59B6" } },
  { text: "🌍 Foros y comunidades\n\n", options: { fontSize: 20, color: "E67E22" } },
  { text: "Combina texto, imágenes y símbolos para transmitir mensajes de manera más ", options: { fontSize: 20, color: "2C3E50" } },
  { text: "dinámica, rápida y expresiva.", options: { fontSize: 20, color: "27AE60", bold: true } }
], {
  x: 1.5,
  y: 1.8,
  w: 7,
  h: 3.2,
  fontSize: 20,
  fontFace: "Arial",
  valign: "top"
});

// ============================================
// DIAPOSITIVA 4: LOS EMOJIS
// ============================================
let slide4 = pres.addSlide();
slide4.background = { fill: "3498DB" };

slide4.addText("😊 Los Emojis como Forma de Comunicación", {
  x: 0.5,
  y: 0.4,
  w: 9,
  h: 0.7,
  fontSize: 38,
  bold: true,
  color: "FFFFFF",
  fontFace: "Arial"
});

// Columna izquierda - Información
slide4.addShape(pres.ShapeType.roundRect, {
  x: 0.5,
  y: 1.4,
  w: 5.5,
  h: 4,
  fill: { color: "FFFFFF" },
  line: { color: "2980B9", width: 2 }
});

slide4.addText([
  { text: "Los emojis funcionan como ", options: { fontSize: 18, color: "2C3E50" } },
  { text: "\"gestos\" o \"emociones\" ", options: { fontSize: 18, color: "E74C3C", bold: true } },
  { text: "dentro del texto.\n\n", options: { fontSize: 18, color: "2C3E50" } },
  { text: "✅ Aclaran el tono del mensaje\n", options: { fontSize: 16, color: "27AE60" } },
  { text: "   (felicidad, sorpresa, sarcasmo...)\n\n", options: { fontSize: 14, color: "7F8C8D" } },
  { text: "✅ Más de 3,600 emojis oficiales\n\n", options: { fontSize: 16, color: "27AE60" } },
  { text: "✅ Evitan malentendidos\n\n", options: { fontSize: 16, color: "27AE60" } },
  { text: "Ejemplo:\n", options: { fontSize: 16, color: "2C3E50", bold: true } },
  { text: "\"Está bien 🙂\" ≠ \"Está bien.\"", options: { fontSize: 15, color: "E74C3C", italic: true } }
], {
  x: 0.8,
  y: 1.7,
  w: 4.9,
  h: 3.5,
  fontSize: 18,
  fontFace: "Arial",
  valign: "top"
});

// Columna derecha - Emojis grandes
slide4.addShape(pres.ShapeType.roundRect, {
  x: 6.2,
  y: 1.4,
  w: 3.3,
  h: 4,
  fill: { color: "FFE66D" }
});

slide4.addText("😀\n😂\n❤️\n👍\n🎉", {
  x: 6.2,
  y: 1.6,
  w: 3.3,
  h: 3.6,
  fontSize: 52,
  align: "center",
  valign: "middle"
});

// ============================================
// DIAPOSITIVA 5: LOS MEMES
// ============================================
let slide5 = pres.addSlide();
slide5.background = { fill: "9B59B6" };

slide5.addText("🎭 Los Memes como Lenguaje Social", {
  x: 0.5,
  y: 0.4,
  w: 9,
  h: 0.7,
  fontSize: 38,
  bold: true,
  color: "FFFFFF",
  fontFace: "Arial"
});

slide5.addShape(pres.ShapeType.roundRect, {
  x: 0.8,
  y: 1.4,
  w: 8.4,
  h: 4,
  fill: { color: "FFFFFF" },
  line: { color: "8E44AD", width: 3 }
});

slide5.addText([
  { text: "Los memes son ", options: { fontSize: 20, color: "2C3E50" } },
  { text: "imágenes, videos o frases ", options: { fontSize: 20, color: "8E44AD", bold: true } },
  { text: "que transmiten ideas o emociones de forma humorística.\n\n", options: { fontSize: 20, color: "2C3E50" } },
  { text: "🔹 Funcionan como un ", options: { fontSize: 18, color: "34495E" } },
  { text: "código cultural compartido\n\n", options: { fontSize: 18, color: "8E44AD", bold: true } },
  { text: "🔹 Evolucionan rápidamente según las tendencias\n\n", options: { fontSize: 18, color: "34495E" } },
  { text: "🔹 Expresan humor, crítica social, sarcasmo o situaciones cotidianas\n\n", options: { fontSize: 18, color: "34495E" } },
  { text: "💡 IMPORTANTE: ", options: { fontSize: 20, color: "E74C3C", bold: true } },
  { text: "Un meme comunica un mensaje complejo usando muy pocas palabras.", options: { fontSize: 18, color: "2C3E50", italic: true } }
], {
  x: 1.2,
  y: 1.7,
  w: 7.6,
  h: 3.5,
  fontSize: 18,
  fontFace: "Arial",
  valign: "top"
});

// ============================================
// DIAPOSITIVA 6: OTRAS FORMAS DE EXPRESIÓN
// ============================================
let slide6 = pres.addSlide();
slide6.background = { fill: "E67E22" };

slide6.addText("🎨 Otras Nuevas Formas de Expresión Digital", {
  x: 0.5,
  y: 0.4,
  w: 9,
  h: 0.7,
  fontSize: 36,
  bold: true,
  color: "FFFFFF",
  fontFace: "Arial"
});

// Crear 4 cajas con diferentes formas de expresión
const boxes = [
  { x: 0.5, y: 1.5, title: "GIFs 🎬", desc: "Pequeñas animaciones que muestran emociones o reacciones", color: "3498DB" },
  { x: 5.2, y: 1.5, title: "Stickers 🎨", desc: "Imágenes personalizadas que complementan el mensaje", color: "9B59B6" },
  { x: 0.5, y: 3.5, title: "Abreviaciones 💬", desc: "XD, LOL, OMG, TQM, BTW, entre otras", color: "1ABC9C" },
  { x: 5.2, y: 3.5, title: "Reacciones ❤️", desc: "Likes, corazones, caritas que resumen emociones", color: "E74C3C" }
];

boxes.forEach(box => {
  slide6.addShape(pres.ShapeType.roundRect, {
    x: box.x,
    y: box.y,
    w: 4.5,
    h: 1.7,
    fill: { color: "FFFFFF" },
    line: { color: box.color, width: 3 }
  });
  
  slide6.addText(box.title, {
    x: box.x + 0.2,
    y: box.y + 0.15,
    w: 4.1,
    h: 0.5,
    fontSize: 22,
    bold: true,
    color: box.color,
    fontFace: "Arial"
  });
  
  slide6.addText(box.desc, {
    x: box.x + 0.2,
    y: box.y + 0.7,
    w: 4.1,
    h: 0.9,
    fontSize: 16,
    color: "2C3E50",
    fontFace: "Arial",
    valign: "top"
  });
});

// ============================================
// DIAPOSITIVA 7: VENTAJAS Y DESAFÍOS
// ============================================
let slide7 = pres.addSlide();
slide7.background = { fill: "F5F5F5" };

slide7.addText("⚖️ Ventajas y Desafíos del Lenguaje Digital", {
  x: 0.5,
  y: 0.4,
  w: 9,
  h: 0.7,
  fontSize: 36,
  bold: true,
  color: "2C3E50",
  fontFace: "Arial"
});

// Columna izquierda - Ventajas
slide7.addShape(pres.ShapeType.roundRect, {
  x: 0.5,
  y: 1.4,
  w: 4.6,
  h: 4,
  fill: { color: "D5F4E6" },
  line: { color: "27AE60", width: 3 }
});

slide7.addText("✅ VENTAJAS", {
  x: 0.7,
  y: 1.6,
  w: 4.2,
  h: 0.5,
  fontSize: 24,
  bold: true,
  color: "27AE60",
  fontFace: "Arial"
});

slide7.addText([
  { text: "• Comunicación más rápida y expresiva\n\n", options: { fontSize: 16, color: "2C3E50" } },
  { text: "• Facilita la interacción en redes sociales\n\n", options: { fontSize: 16, color: "2C3E50" } },
  { text: "• Resume emociones complejas con una imagen\n\n", options: { fontSize: 16, color: "2C3E50" } },
  { text: "• Fomenta la creatividad y cultura digital", options: { fontSize: 16, color: "2C3E50" } }
], {
  x: 0.8,
  y: 2.3,
  w: 4,
  h: 2.9,
  fontSize: 16,
  fontFace: "Arial",
  valign: "top"
});

// Columna derecha - Desafíos
slide7.addShape(pres.ShapeType.roundRect, {
  x: 5.4,
  y: 1.4,
  w: 4.6,
  h: 4,
  fill: { color: "FADBD8" },
  line: { color: "E74C3C", width: 3 }
});

slide7.addText("⚠️ DESAFÍOS", {
  x: 5.6,
  y: 1.6,
  w: 4.2,
  h: 0.5,
  fontSize: 24,
  bold: true,
  color: "E74C3C",
  fontFace: "Arial"
});

slide7.addText([
  { text: "• Puede generar malentendidos\n\n", options: { fontSize: 16, color: "2C3E50" } },
  { text: "• Significados diferentes según la cultura\n\n", options: { fontSize: 16, color: "2C3E50" } },
  { text: "• Dificulta la comunicación formal\n\n", options: { fontSize: 16, color: "2C3E50" } },
  { text: "• Cambia muy rápido, códigos obsoletos", options: { fontSize: 16, color: "2C3E50" } }
], {
  x: 5.7,
  y: 2.3,
  w: 4,
  h: 2.9,
  fontSize: 16,
  fontFace: "Arial",
  valign: "top"
});

// ============================================
// DIAPOSITIVA 8: IMPACTO EN LA COMUNICACIÓN
// ============================================
let slide8 = pres.addSlide();
slide8.background = { fill: "1ABC9C" };

slide8.addText("🌍 Impacto en la Comunicación Actual", {
  x: 0.5,
  y: 0.4,
  w: 9,
  h: 0.7,
  fontSize: 40,
  bold: true,
  color: "FFFFFF",
  fontFace: "Arial"
});

slide8.addShape(pres.ShapeType.roundRect, {
  x: 1,
  y: 1.5,
  w: 8,
  h: 3.8,
  fill: { color: "FFFFFF" },
  line: { color: "16A085", width: 3 }
});

slide8.addText([
  { text: "El lenguaje digital ha ", options: { fontSize: 22, color: "2C3E50" } },
  { text: "modificado la manera en que nos expresamos.\n\n", options: { fontSize: 22, color: "16A085", bold: true } },
  { text: "Hoy, muchas conversaciones ", options: { fontSize: 20, color: "34495E" } },
  { text: "no se entienden sin emojis o memes. ", options: { fontSize: 20, color: "E74C3C", bold: true } },
  { text: "Estos elementos forman parte del ", options: { fontSize: 20, color: "34495E" } },
  { text: "vocabulario cotidiano ", options: { fontSize: 20, color: "16A085", bold: true } },
  { text: "y reflejan cómo la tecnología influye en:\n\n", options: { fontSize: 20, color: "34495E" } },
  { text: "📱 La cultura\n", options: { fontSize: 20, color: "3498DB" } },
  { text: "👥 Las relaciones sociales\n", options: { fontSize: 20, color: "9B59B6" } },
  { text: "💬 La forma de expresar emociones\n", options: { fontSize: 20, color: "E67E22" } },
  { text: "🌐 La identidad digital", options: { fontSize: 20, color: "1ABC9C" } }
], {
  x: 1.5,
  y: 1.8,
  w: 7,
  h: 3.2,
  fontSize: 20,
  fontFace: "Arial",
  valign: "top"
});

// ============================================
// DIAPOSITIVA 9: CONCLUSIÓN
// ============================================
let slide9 = pres.addSlide();
slide9.background = { fill: "2C3E50" };

slide9.addText("🎯 Conclusión", {
  x: 0.5,
  y: 0.5,
  w: 9,
  h: 0.7,
  fontSize: 44,
  bold: true,
  color: "FFE66D",
  fontFace: "Arial",
  align: "center"
});

slide9.addShape(pres.ShapeType.roundRect, {
  x: 1,
  y: 1.5,
  w: 8,
  h: 3.5,
  fill: { color: "34495E" },
  line: { color: "FFE66D", width: 4 }
});

slide9.addText([
  { text: "El lenguaje digital ", options: { fontSize: 24, color: "FFFFFF", bold: true } },
  { text: "no es solo una moda pasajera, ", options: { fontSize: 22, color: "ECF0F1" } },
  { text: "es una evolución natural ", options: { fontSize: 24, color: "FFE66D", bold: true } },
  { text: "de cómo nos comunicamos.\n\n", options: { fontSize: 22, color: "ECF0F1" } },
  { text: "Los emojis, memes, GIFs y stickers ", options: { fontSize: 20, color: "3498DB" } },
  { text: "han enriquecido nuestra capacidad de expresión, ", options: { fontSize: 20, color: "ECF0F1" } },
  { text: "permitiéndonos transmitir emociones y contextos ", options: { fontSize: 20, color: "ECF0F1" } },
  { text: "que las palabras solas no pueden capturar.\n\n", options: { fontSize: 20, color: "ECF0F1" } },
  { text: "🚀 La comunicación digital seguirá evolucionando, ", options: { fontSize: 20, color: "1ABC9C" } },
  { text: "y nosotros con ella.", options: { fontSize: 20, color: "FFE66D", bold: true } }
], {
  x: 1.5,
  y: 1.8,
  w: 7,
  h: 3,
  fontSize: 20,
  fontFace: "Arial",
  valign: "top",
  align: "center"
});

slide9.addText("😊 💬 🌐 🎨 ❤️ 🚀", {
  x: 1,
  y: 5.2,
  w: 8,
  h: 0.5,
  fontSize: 40,
  align: "center"
});

// ============================================
// GUARDAR PRESENTACIÓN
// ============================================
console.log("Generando presentación...");
pres.writeFile({ fileName: "Lenguaje_Digital_Presentacion.pptx" })
  .then(() => {
    console.log("✅ ¡Presentación creada exitosamente!");
    console.log("📄 Archivo: Lenguaje_Digital_Presentacion.pptx");
    console.log("📊 Total de diapositivas: 9");
  })
  .catch(err => {
    console.error("❌ Error al crear la presentación:", err);
  });
