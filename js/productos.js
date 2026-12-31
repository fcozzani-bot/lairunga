/* ============================================================
   LAIRUNGA · datos del catálogo
   Acá se edita todo lo que cambia seguido: el WhatsApp, los
   productos, los precios y los talles. No hace falta tocar el HTML.
   ============================================================ */
window.LAIRUNGA = {
  /* Número de WhatsApp con código de país, sin + ni espacios.
     Ej. Argentina: 549 + característica sin 0 + número sin 15 → 5491123456789 */
  whatsapp: '5491170822223',   /* +54 9 11 7082-2223 */

  /* Usuario de Instagram, sin @ */
  instagram: 'lairunga',

  /* Tabla general de talles, en centímetros (rangos del cuerpo, no de la prenda). */
  talles: [
    { t: 'XS', busto: [78, 82],  bajoBusto: [66, 70], cintura: [60, 64], cadera: [84, 88]  },
    { t: 'S',  busto: [82, 86],  bajoBusto: [70, 74], cintura: [64, 68], cadera: [88, 92]  },
    { t: 'M',  busto: [86, 90],  bajoBusto: [74, 78], cintura: [68, 72], cadera: [92, 96]  },
    { t: 'L',  busto: [90, 96],  bajoBusto: [78, 82], cintura: [72, 78], cadera: [96, 102] },
    { t: 'XL', busto: [96, 102], bajoBusto: [82, 86], cintura: [78, 84], cadera: [102, 108] }
  ],

  /* Nombres que se muestran para cada estampa (el filtro se arma solo con las que haya). */
  estampas: {
    animal: 'Animal print',
    rayas: 'Rayas',
    cuadrille: 'Cuadrillé',
    puntos: 'Puntos',
    flores: 'Flores',
    brillo: 'Brillo'
  },

  /* Cada producto:
     tipo:     'lisa' o 'estampa'
     estampa:  solo si es estampa → animal | rayas | cuadrille | puntos | flores
     precio:   el conjunto completo, en pesos
     talles:   los talles que hay (un solo talle por conjunto)
     agotados: talles sin stock (se muestran tachados)
     top / bombacha: el corte, y medidas de la prenda
     foto:     ruta a una foto (ej. 'img/coral.jpg'). Si queda vacía se muestra el dibujo.
     dibujo:   colores y estampa del dibujo que reemplaza a la foto */
  productos: [
    /* Modelo con fotos reales. Si un modelo tiene "colores", la clienta elige el color en la ficha.
       precio: null → se muestra «Consultar» hasta que lo cargues. */
    { id: 'dorothy-lila', nombre: 'Dorothy Lila', tipo: 'estampa', estampa: 'cuadrille', precio: 40000,
      talles: ['XS','S','M','L'], agotados: [],
      top: { corte: 'Triángulo de tiras finas', detalle: 'Se ata al cuello y en la espalda.' },
      bombacha: { corte: 'Colaless regulable', detalle: 'Tiras laterales para ajustar el calce.' },
      descripcion: 'Cuadrillé vichy lila.',
      foto: 'img/dorothy-lila.jpg',
      dibujo: { pat: 'cuadrille', c1: '#fbfbf8', c2: '#8f86d6', top: 'triangulo', abajo: 'cola', fondo: '#d8cdbb' } },

    { id: 'dorothy-celeste', nombre: 'Dorothy Celeste', tipo: 'estampa', estampa: 'cuadrille', precio: 40000,
      talles: ['XS','S','M','L'], agotados: [],
      top: { corte: 'Triángulo de tiras finas', detalle: 'Se ata al cuello y en la espalda.' },
      bombacha: { corte: 'Colaless regulable', detalle: 'Tiras laterales para ajustar el calce.' },
      descripcion: 'Cuadrillé vichy celeste.',
      foto: 'img/dorothy-celeste.jpg',
      dibujo: { pat: 'cuadrille', c1: '#fbfbf8', c2: '#5fc3dc', top: 'triangulo', abajo: 'cola', fondo: '#d8cdbb' } },

    { id: 'dorothy-roja', nombre: 'Dorothy Roja', tipo: 'estampa', estampa: 'cuadrille', precio: 40000,
      talles: ['XS','S','M','L'], agotados: [],
      top: { corte: 'Triángulo de tiras finas', detalle: 'Se ata al cuello y en la espalda.' },
      bombacha: { corte: 'Colaless de tiras', detalle: 'Se ata a los costados.' },
      descripcion: 'Cuadrillé vichy rojo.',
      foto: 'img/dorothy-roja.jpg',
      dibujo: { pat: 'cuadrille', c1: '#fbfbf8', c2: '#e0383a', top: 'triangulo', abajo: 'cola', fondo: '#d8cdbb' } },

    { id: 'dorothy-azul', nombre: 'Dorothy Azul', tipo: 'estampa', estampa: 'cuadrille', precio: 40000,
      talles: ['XS','S','M','L'], agotados: [],
      top: { corte: 'Triángulo de tiras finas', detalle: 'Se ata al cuello y en la espalda.' },
      bombacha: { corte: 'Colaless de tiras', detalle: 'Se ata a los costados.' },
      descripcion: 'Cuadrillé vichy azul.',
      foto: 'img/dorothy-azul.jpg',
      dibujo: { pat: 'cuadrille', c1: '#fbfbf8', c2: '#2b3a7a', top: 'triangulo', abajo: 'cola', fondo: '#d8cdbb' } },

    { id: 'ambar-roja', nombre: 'Ámbar Roja', tipo: 'estampa', estampa: 'cuadrille', precio: 40000,
      talles: ['XS','S','M','L'], agotados: [],
      top: { corte: 'Triángulo de tiras finas', detalle: 'Se ata al cuello y en la espalda.' },
      bombacha: { corte: 'Colaless de tiras', detalle: 'Se ata a los costados.' },
      descripcion: 'Cuadrillé vichy rojo con bordes y tiras en rojo liso.',
      foto: 'img/ambar-roja-2.jpg',
      dibujo: { pat: 'cuadrille', c1: '#fbfbf8', c2: '#e0383a', top: 'triangulo', abajo: 'cola', fondo: '#d8cdbb' } },

    { id: 'ambar-marron', nombre: 'Ámbar Marrón', tipo: 'estampa', estampa: 'cuadrille', precio: 40000,
      talles: ['XS','S','M','L'], agotados: [],
      top: { corte: 'Triángulo de tiras finas', detalle: 'Se ata al cuello y en la espalda.' },
      bombacha: { corte: 'Colaless de tiras', detalle: 'Se ata a los costados.' },
      descripcion: 'Cuadrillé vichy marrón con bordes y tiras en marrón liso.',
      foto: 'img/ambar-marron-2.jpg',
      dibujo: { pat: 'cuadrille', c1: '#fbfbf8', c2: '#5a3222', top: 'triangulo', abajo: 'cola', fondo: '#d8cdbb' } },

    { id: 'ambar-negra', nombre: 'Ámbar Negra', tipo: 'estampa', estampa: 'cuadrille', precio: 40000,
      talles: ['XS','S','M','L'], agotados: [],
      top: { corte: 'Triángulo de tiras finas', detalle: 'Se ata al cuello y en la espalda.' },
      bombacha: { corte: 'Colaless de tiras', detalle: 'Se ata a los costados.' },
      descripcion: 'Cuadrillé vichy negro con bordes y tiras en negro liso.',
      foto: 'img/ambar-negra.jpg',
      dibujo: { pat: 'cuadrille', c1: '#fbfbf8', c2: '#151515', top: 'triangulo', abajo: 'cola', fondo: '#d8cdbb' } },

    { id: 'charo-amarilla', nombre: 'Charo Amarilla', tipo: 'estampa', estampa: 'puntos', precio: 40000,
      talles: ['XS','S','M','L'], agotados: [],
      top: { corte: 'Triángulo de tiras finas', detalle: 'Se ata al cuello y en la espalda.' },
      bombacha: { corte: 'Colaless de tiras', detalle: 'Se ata a los costados.' },
      descripcion: 'Lunares marrones sobre amarillo manteca.',
      foto: 'img/charo-amarilla.jpg',
      dibujo: { pat: 'puntos', c1: '#f1dc9a', c2: '#4a2c1c', top: 'triangulo', abajo: 'cola', fondo: '#d8cdbb' } },

    { id: 'charo-marron', nombre: 'Charo Marrón', tipo: 'estampa', estampa: 'puntos', precio: 40000,
      talles: ['XS','S','M','L'], agotados: [],
      top: { corte: 'Triángulo de tiras finas', detalle: 'Se ata al cuello y en la espalda.' },
      bombacha: { corte: 'Colaless de tiras', detalle: 'Se ata a los costados.' },
      descripcion: 'Lunares blancos sobre marrón chocolate.',
      foto: 'img/charo-marron.jpg',
      dibujo: { pat: 'puntos', c1: '#5a3222', c2: '#fbf6ef', top: 'triangulo', abajo: 'cola', fondo: '#d8cdbb' } },

    { id: 'charo-negra', nombre: 'Charo Negra', tipo: 'estampa', estampa: 'puntos', precio: 40000,
      talles: ['XS','S','M','L'], agotados: [],
      top: { corte: 'Triángulo de tiras finas', detalle: 'Se ata al cuello y en la espalda.' },
      bombacha: { corte: 'Colaless de tiras', detalle: 'Se ata a los costados.' },
      descripcion: 'Lunares blancos sobre negro.',
      foto: 'img/charo-negra.jpg',
      dibujo: { pat: 'puntos', c1: '#151515', c2: '#fbf6ef', top: 'triangulo', abajo: 'cola', fondo: '#d8cdbb' } },

    { id: 'nara-negra', nombre: 'Nara Negra', tipo: 'estampa', estampa: 'brillo', precio: 40000,
      talles: ['XS','S','M','L'], agotados: [],
      top: { corte: 'Triángulo de tiras finas', detalle: 'Se ata al cuello y en la espalda.' },
      bombacha: { corte: 'Colaless de tiras', detalle: 'Se ata a los costados.' },
      descripcion: 'Negro con brillo.',
      foto: 'img/nara-negra.jpg',
      dibujo: { pat: 'lisa', c1: '#1a1a1a', top: 'triangulo', abajo: 'cola', fondo: '#d8cdbb' } },

    { id: 'rita-verde-ingles', nombre: 'Rita Verde Inglés', tipo: 'lisa', precio: 35000,
      talles: ['XS','S','M','L'], agotados: [],
      top: { corte: 'Triángulo de tiras finas', detalle: 'Se ata al cuello y en la espalda.' },
      bombacha: { corte: 'Colaless de tiras', detalle: 'Se ata a los costados.' },
      descripcion: 'Lisa, en verde inglés.',
      foto: 'img/rita-verde-ingles-2.jpg',
      dibujo: { pat: 'lisa', c1: '#1d5a3c', top: 'triangulo', abajo: 'cola', fondo: '#d8cdbb' } },

    { id: 'rita-azul-marino', nombre: 'Rita Azul Marino', tipo: 'lisa', precio: 35000,
      talles: ['XS','S','M','L'], agotados: [],
      top: { corte: 'Triángulo de tiras finas', detalle: 'Se ata al cuello y en la espalda.' },
      bombacha: { corte: 'Colaless de tiras', detalle: 'Se ata a los costados.' },
      descripcion: 'Lisa, en azul marino.',
      foto: 'img/rita-azul-marino.jpg',
      dibujo: { pat: 'lisa', c1: '#1c2433', top: 'triangulo', abajo: 'cola', fondo: '#d8cdbb' } },

    { id: 'coral', nombre: 'Coral', tipo: 'lisa', precio: 35000,
      talles: ['XS','S','M','L'], agotados: [],
      top: { corte: 'Triángulo con tazas removibles', detalle: 'Se ata al cuello y en la espalda.' },
      bombacha: { corte: 'Colaless regulable', detalle: 'Tiras laterales para ajustar el calce.' },
      descripcion: 'El rojo de la orilla. Lycra con forro, secado rápido.',
      foto: '', dibujo: { pat: 'lisa', c1: '#e0473a', top: 'triangulo', abajo: 'cola', fondo: '#f6d9d2' } },

    { id: 'bruma', nombre: 'Bruma', tipo: 'lisa', precio: 35000,
      talles: ['XS','S','M','L','XL'], agotados: ['XS'],
      top: { corte: 'Triángulo con tazas removibles', detalle: 'Se ata al cuello y en la espalda.' },
      bombacha: { corte: 'Colaless regulable', detalle: 'Tiras laterales para ajustar el calce.' },
      descripcion: 'Negro profundo, el que va con todo.',
      foto: '', dibujo: { pat: 'lisa', c1: '#1f1f22', top: 'triangulo', abajo: 'cola', fondo: '#d9d6d0' } },

    { id: 'arena', nombre: 'Arena', tipo: 'lisa', precio: 35000,
      talles: ['S','M','L'], agotados: [],
      top: { corte: 'Bandeau con breteles desmontables', detalle: 'Banda con silicona para que no se baje.' },
      bombacha: { corte: 'Tiro alto', detalle: 'Cubre el ombligo, cola media.' },
      descripcion: 'Color arena mojada, textura acanalada.',
      foto: '', dibujo: { pat: 'lisa', c1: '#cfae86', top: 'bandeau', abajo: 'alto', fondo: '#efe4d3' } },

    { id: 'laguna', nombre: 'Laguna', tipo: 'lisa', precio: 35000,
      talles: ['XS','S','M','L'], agotados: [],
      top: { corte: 'Triángulo con tazas removibles', detalle: 'Se ata al cuello y en la espalda.' },
      bombacha: { corte: 'Colaless regulable', detalle: 'Tiras laterales para ajustar el calce.' },
      descripcion: 'Verde agua, como el mar del video.',
      foto: '', dibujo: { pat: 'lisa', c1: '#1f9e98', top: 'triangulo', abajo: 'cola', fondo: '#cdebe6' } },

    { id: 'pitanga', nombre: 'Pitanga', tipo: 'lisa', precio: 35000,
      talles: ['S','M','L','XL'], agotados: [],
      top: { corte: 'Bandeau con breteles desmontables', detalle: 'Banda con silicona para que no se baje.' },
      bombacha: { corte: 'Colaless regulable', detalle: 'Tiras laterales para ajustar el calce.' },
      descripcion: 'Rosa chicle, para la foto.',
      foto: '', dibujo: { pat: 'lisa', c1: '#ee86ad', top: 'bandeau', abajo: 'cola', fondo: '#f9dde8' } },

    { id: 'oliva', nombre: 'Oliva', tipo: 'lisa', precio: 35000,
      talles: ['XS','S','M'], agotados: ['M'],
      top: { corte: 'Triángulo con tazas removibles', detalle: 'Se ata al cuello y en la espalda.' },
      bombacha: { corte: 'Tiro alto', detalle: 'Cubre el ombligo, cola media.' },
      descripcion: 'Verde oliva mate.',
      foto: '', dibujo: { pat: 'lisa', c1: '#7a8350', top: 'triangulo', abajo: 'alto', fondo: '#e3e4d2' } },

    { id: 'yaguarete', nombre: 'Yaguareté', tipo: 'estampa', estampa: 'animal', precio: 40000,
      talles: ['XS','S','M','L'], agotados: [],
      top: { corte: 'Triángulo con tazas removibles', detalle: 'Se ata al cuello y en la espalda.' },
      bombacha: { corte: 'Colaless regulable', detalle: 'Tiras laterales para ajustar el calce.' },
      descripcion: 'Animal print leopardo en tonos tostados.',
      foto: '', dibujo: { pat: 'leopardo', c1: '#d8b07a', c2: '#3a2a1d', c3: '#9a6534', top: 'triangulo', abajo: 'cola', fondo: '#f1e3cf' } },

    { id: 'cebra', nombre: 'Cebra', tipo: 'estampa', estampa: 'animal', precio: 40000,
      talles: ['S','M','L'], agotados: [],
      top: { corte: 'Bandeau con breteles desmontables', detalle: 'Banda con silicona para que no se baje.' },
      bombacha: { corte: 'Tiro alto', detalle: 'Cubre el ombligo, cola media.' },
      descripcion: 'Rayas de cebra en blanco y negro.',
      foto: '', dibujo: { pat: 'cebra', c1: '#f4f1ea', c2: '#1d1d1f', top: 'bandeau', abajo: 'alto', fondo: '#e2e0db' } },

    { id: 'marinera', nombre: 'Marinera', tipo: 'estampa', estampa: 'rayas', precio: 40000,
      talles: ['XS','S','M','L','XL'], agotados: [],
      top: { corte: 'Bandeau con breteles desmontables', detalle: 'Banda con silicona para que no se baje.' },
      bombacha: { corte: 'Tiro alto', detalle: 'Cubre el ombligo, cola media.' },
      descripcion: 'Rayas finas azul marino sobre blanco.',
      foto: '', dibujo: { pat: 'rayas', c1: '#f7f5f0', c2: '#22396b', ang: 0, ancho: 14, top: 'bandeau', abajo: 'alto', fondo: '#d6e2ef' } },

    { id: 'caramelo', nombre: 'Caramelo', tipo: 'estampa', estampa: 'rayas', precio: 40000,
      talles: ['XS','S','M'], agotados: [],
      top: { corte: 'Triángulo con tazas removibles', detalle: 'Se ata al cuello y en la espalda.' },
      bombacha: { corte: 'Colaless regulable', detalle: 'Tiras laterales para ajustar el calce.' },
      descripcion: 'Rayas en diagonal rosa y crema.',
      foto: '', dibujo: { pat: 'rayas', c1: '#fbf1e6', c2: '#ef8fb1', ang: 45, ancho: 20, top: 'triangulo', abajo: 'cola', fondo: '#fbe3ea' } },

    { id: 'picnic', nombre: 'Picnic', tipo: 'estampa', estampa: 'cuadrille', precio: 40000, tag: 'últimos',
      talles: ['S','M','L'], agotados: ['L'],
      top: { corte: 'Triángulo con tazas removibles', detalle: 'Se ata al cuello y en la espalda.' },
      bombacha: { corte: 'Colaless regulable', detalle: 'Tiras laterales para ajustar el calce.' },
      descripcion: 'Cuadrillé vichy rojo, de mantel de verano.',
      foto: '', dibujo: { pat: 'cuadrille', c1: '#fbf8f3', c2: '#d8402f', top: 'triangulo', abajo: 'cola', fondo: '#f6dcd6' } },

    { id: 'vichy', nombre: 'Vichy', tipo: 'estampa', estampa: 'cuadrille', precio: 40000,
      talles: ['XS','S','M','L'], agotados: [],
      top: { corte: 'Bandeau con breteles desmontables', detalle: 'Banda con silicona para que no se baje.' },
      bombacha: { corte: 'Tiro alto', detalle: 'Cubre el ombligo, cola media.' },
      descripcion: 'Cuadrillé celeste y blanco.',
      foto: '', dibujo: { pat: 'cuadrille', c1: '#fbfbf8', c2: '#5d9fd6', top: 'bandeau', abajo: 'alto', fondo: '#d9e9f6' } },

    { id: 'lunares', nombre: 'Lunares', tipo: 'estampa', estampa: 'puntos', precio: 40000,
      talles: ['XS','S','M','L','XL'], agotados: [],
      top: { corte: 'Triángulo con tazas removibles', detalle: 'Se ata al cuello y en la espalda.' },
      bombacha: { corte: 'Colaless regulable', detalle: 'Tiras laterales para ajustar el calce.' },
      descripcion: 'Lunares blancos sobre rojo.',
      foto: '', dibujo: { pat: 'puntos', c1: '#d63a33', c2: '#fbf6ef', r: 4.5, paso: 22, top: 'triangulo', abajo: 'cola', fondo: '#f4d6d1' } },

    { id: 'confite', nombre: 'Confite', tipo: 'estampa', estampa: 'puntos', precio: 40000,
      talles: ['S','M','L'], agotados: [],
      top: { corte: 'Bandeau con breteles desmontables', detalle: 'Banda con silicona para que no se baje.' },
      bombacha: { corte: 'Colaless regulable', detalle: 'Tiras laterales para ajustar el calce.' },
      descripcion: 'Puntitos blancos sobre negro.',
      foto: '', dibujo: { pat: 'puntos', c1: '#1d1d1f', c2: '#f4f1ea', r: 2.6, paso: 14, top: 'bandeau', abajo: 'cola', fondo: '#dcdad5' } },

    { id: 'jazmin', nombre: 'Jazmín', tipo: 'estampa', estampa: 'flores', precio: 40000,
      talles: ['XS','S','M','L'], agotados: [],
      top: { corte: 'Triángulo con tazas removibles', detalle: 'Se ata al cuello y en la espalda.' },
      bombacha: { corte: 'Tiro alto', detalle: 'Cubre el ombligo, cola media.' },
      descripcion: 'Florcitas blancas sobre celeste.',
      foto: '', dibujo: { pat: 'flores', c1: '#8cc7ee', c2: '#ffffff', c3: '#f4c542', top: 'triangulo', abajo: 'alto', fondo: '#dbeefa' } },

    { id: 'hibisco', nombre: 'Hibisco', tipo: 'estampa', estampa: 'flores', precio: 40000,
      talles: ['S','M','L','XL'], agotados: [],
      top: { corte: 'Triángulo con tazas removibles', detalle: 'Se ata al cuello y en la espalda.' },
      bombacha: { corte: 'Colaless regulable', detalle: 'Tiras laterales para ajustar el calce.' },
      descripcion: 'Flores rosas sobre verde agua.',
      foto: '', dibujo: { pat: 'flores', c1: '#2aa39c', c2: '#f39bbd', c3: '#fff3c4', top: 'triangulo', abajo: 'cola', fondo: '#d3ece8' } }
  ]
};
