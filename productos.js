/*
  MYTHOS · Catálogo
  ------------------------------------------------------------------
  Cada pieza de la colección es un objeto de esta lista. El orden de la
  lista es el orden en el que aparecen en la web.

  TEXTOS: copiados literalmente del documento «MYTHOS información.pdf».
  No se ha corregido ni reescrito nada. Los únicos añadidos son:
    · los títulos de los apartados de la ficha ("titulo"),
    · "nombre", "lema" y "categoria", que se usan para mostrar y filtrar.
  Las palabras entre asteriscos se muestran en cursiva (*Eneida*), igual que en el PDF.
  Las llamadas [1], [2]… y [9 y 10] son las del PDF y enlazan a la fuente
  primaria con ese número en fuentes.js.

  IMÁGENES
  Cada pieza tiene dos fotos:
    · look  → la foto principal: la modelo con la pieza puesta.
    · pieza → la segunda foto: la prenda sola o el objeto solo.
  Ruta: assets/<id>-look.webp y assets/<id>-pieza.webp.
  Versión grande para el visor ampliado: assets/zoom/ con el mismo nombre.

  "fuentes": fuentes de fuentes.js que se muestran al final de la ficha.
*/
window.MYTHOS_PRODUCTS = [
  {
    id: "zeus",
    nombre: "Zeus",
    lema: "AUCTORITAS DIVINA",
    lemaNota: "Del latín, “autoridad divina”.",
    categoria: "Prendas",
    etiqueta: "Prenda",
    prenda: "traje de lana blanco marfil y bordados dorados y capa de seda natural.",
    colores: "blanco y dorado.",
    materiales: "lana, seda y bordado",
    imagenes: { look: "assets/zeus-look.webp", pieza: "assets/zeus-pieza.webp" },
    secciones: [
      {
        titulo: "Diseño y confección",
        parrafos: [
          "El conjunto diseñado en base al dios griego Zeus es un traje de sastrería blanca detallado con bordados dorados cosidos a mano y acompañado de una capa larga y lisa. El atuendo representa la autoridad y el carácter divino de Zeus, dios del trueno y del cielo y gobernador del Olimpo.",
          "El traje está constituido por una chaqueta de hombros definidos y una botonadura cruzada, un pantalón blanco una camisa blanca lisa. La capa que cae de los hombros hasta el suelo es el elemento más representativo del conjunto, cae con fluidez y destella por su ligero brillo. Su amplitud y longitud refuerzan visualmente la presencia imponente del dios y el movimiento de la tela aporta solemnidad y elegancia. Los bordados de hilos dorados, distribuidos por las solapas, hombros y bordes de la chaqueta y capa, simbolizan la realeza y el poder del dios de los dioses."
        ]
      },
      {
        titulo: "Contexto mitológico",
        parrafos: [
          "Zeus, dios del cielo y del trueno, es el rey supremo de los dioses olímpicos y el gobernante del Olimpo. Es hijo del titán Cronos y Rea. Arrebató el trono a su padre después de emprender una guerra contra él y otros dioses llamados titanes. Zeus y sus hermanos Poseidón y Hades se repartieron el dominio del mundo tras vencer a los titanes y se convirtió en gobernante supremo junto a su esposa y hermana Hera. Tuvo hijos con multitud de diosas, ninfas y mujeres mortales; Ares, dios de la guerra, Hermes, dios del comercio, y Apolo, dios del sol, entre otros.",
          "En la antigua Grecia, Zeus era el dios arquetípico y supremo, ejercía el gobierno del universo e impartía justicia. Su arquetipo era el rayo, forjado por los cíclopes, el cetro, el trono, la cornucopia y el águila."
        ]
      },
      {
        titulo: "Referencias literarias",
        parrafos: [
          "Una referencia literaria que nos gusta citar de Zeus, conocido en la literatura latina con el nombre de Júpiter, aparece en *Amores* de Ovidio en el libro I, canto 10, versos 7-8. En este canto de la elegía el poeta reprocha a su amada que exija objetos materiales por cada encuentro amoroso que tienen y en medio de su crítica alude mediante el toro y águila -animales representativos que Zeus llegó a utilizar para secuestrar a algunas de sus amantes- la vida amorosa de Zeus, reconocido por sus centenares de aventuras amorosas. Esta apelación nos resulta propia de mencionar porque Zeus representa aquí el amante poderoso capaz de transformarse en águila o en toro para conseguir a sus amadas. [1]"
        ]
      },
      {
        titulo: "Interpretación",
        parrafos: [
          "La elección de un traje moderno para representar al dios Zeus se debe de interpretar como la forma de trasladar el poder de Zeus a la actualidad, es el equivalente contemporáneo al presente. Los bordados dorados sobre la tela blanca equilibran la soberanía y riqueza con la divinidad y la luz. El diseño contrapone la severidad del traje con la fluidez de la capa, representando la balanza entre el orden y el dominio del Olimpo. Así, la vestimenta reproduce la autoridad divina del dios de los dioses en alta costura."
        ]
      }
    ],
    fuentes: ["p1", "s1", "s2"]
  },

  {
    id: "hera",
    nombre: "Hera",
    lema: "JUNO",
    lemaNota: "Referencia al nombre romano de la diosa Hera.",
    categoria: "Prendas",
    etiqueta: "Prenda",
    prenda: "vestido de satén duquesa de seda en color burdeos con detalles dorados y estructura asimétrica.",
    colores: "burdeos y dorado.",
    materiales: "seda y bordados.",
    imagenes: { look: "assets/hera-look.webp", pieza: "assets/hera-pieza.webp" },
    secciones: [
      {
        titulo: "Diseño y confección",
        parrafos: [
          "El vestido diseñado en honor a la diosa griega Hera presenta una estructura larga y asimétrica confeccionada en un tono burdeos con bordados dorados y espalda descubierta. La elección de su diseño evoca en la divinidad poderosa, elegante y sofisticada de Hera.",
          "El vestido presenta un único tirante ancho que cruza diagonalmente el torso y deja al descubierto el hombro contrario, recreando el peplo con el cual se la describe en cada una de sus representaciones. Incorpora aberturas estratégicas en la cintura y en la falda que refuerzan la expresión femenina de seguridad y carácter. La espalda descubierta ha sido creada detalladamente para resaltar la sensualidad femenina sin abandonar la elegancia. El color burdeos se asocia tradicionalmente con la realeza y distinción. Transmite madurez y, además, su tonalidad rojiza evoca en la pasión e intensidad emocional que la caracteriza en algunos de sus mitos relacionados con los conflictos matrimoniales que protagonizó."
        ]
      },
      {
        titulo: "Contexto mitológico",
        parrafos: [
          "Hera, diosa del matrimonio y la familia, y protectora de las mujeres en el parto, es la esposa y hermana de Zeus y reina de los antiguos dioses griegos. Es hija de Cronos y Rea, y madre de Ares, Hebe e Ilitía. Lo más característico de Hera es su carácter dual: era una mujer fiel y protectora, pero las infidelidades de su esposo Zeus la convierten en la divinidad más celosa y vengativa de todo el olimpo, aprovechaba cualquier oportunidad para vengarse de las innumerables amantes de Zeus y de sus hijos ilegítimos. Constituía el arquetipo de mujer tradicional, defensora del matrimonio y de la vida familiar. Se la representa siempre como a una imponente mujer ya en su madurez, de gran belleza, aunque con aspecto severo.",
          "El símbolo principal de Hera es el pavo real, al cual adoptó por su símbolo de orgullo, belleza y elegancia, el cuco y la flor de lirio. Se la representa vestida con un peplo y sosteniendo un cetro real en una mano y un lirio en la otra."
        ]
      },
      {
        titulo: "Referencias literarias",
        parrafos: [
          "En las primeras líneas de la *Eneida* de Virgilio, este se refiere a Hera mediante su nombre romano Juno y la cita como “la severa Juno” en referencia al carácter vengativo que tendrá la diosa hacia Eneas y los troyanos. Esto ocurre debido a que la diosa, según la literatura griega, mantiene una enemistad hacia Troya porque el príncipe Troyano Paris escogió a Afrodita como la diosa más bella en vez de a ella y tal decisión le generó un profundo odio hacia los troyanos. [2]"
        ]
      },
      {
        titulo: "Interpretación",
        parrafos: [
          "La creación de un vestido burdeos bordado de dorado con estructura asimétrica inspirado en Hera simboliza la majestuosidad y feminidad de la diosa del matrimonio en una perfecta mezcla de su divinidad con la actualidad. No nos hemos limitado simplemente a construir una prenda basada en túnicas y peplos, sino que hemos llevado la descripción de la diosa a la moda presente mediante los cortes, asimetrías y aberturas."
        ]
      }
    ],
    fuentes: ["p2", "s3", "s4", "s5"]
  },

  {
    id: "poseidon",
    nombre: "Poseidón",
    lema: "FLUCTUS NEPTUNI",
    lemaNota: "Del latín, “las olas de Neptuno”.",
    categoria: "Prendas",
    etiqueta: "Prenda",
    prenda: "abrigo largo azul marino de jacquard de seda.",
    colores: "azul marino y dorado.",
    materiales: "seda.",
    imagenes: { look: "assets/poseidon-look.webp", pieza: "assets/poseidon-pieza.webp" },
    secciones: [
      {
        titulo: "Diseño y confección",
        parrafos: [
          "La prenda diseñada en homenaje a Poseidón es un abrigo de inspiración majestuosa de gran longitud que busca imitar los largos mantos y túnicas de la época griega. El color azul marino oscuro evoca a los mares y las profundidades del océano, elemento del cual Poseidón es soberano. El abrigo tiene una gran longitud que enfatiza la majestuosidad propia de un dios y marca la elegancia a través de sus solapas definidas, hombros estructurados, botonadura frontal y bordados curvilíneos metálicos. Los bordados de hilos dorados y plateados son el elemento protagonista de la prenda. Se distribuyen desde las mangas hasta el bajo del abrigo mediante curvas y ondas que plasman el movimiento de las olas y corrientes del mar. El color azul marino oscuro, más allá de representar las profundidades del océano, también conmemora la capacidad del dios en desencadenar tempestades y terremotos."
        ]
      },
      {
        titulo: "Contexto mitológico",
        parrafos: [
          "Poseidón, dios griego del mar y de los ríos, el creador de tormentas e inundaciones y portador de terremotos y de destrucción. Es hijo de Cronos y Rea, y hermano de Zeus y Hades. Fue una figura clave en la derrota de los titanes y en su victoria ganó los mares. Es esposo de la nereida Anfítrite y padre de Tritón, Rodo y Bentesicime. Tuvo muchos otros hijos con varias de sus amantes. Es una de las divinidades más veneradas y temidas por su carácter violento e irreflexivo, aunque, también es un dios benévolo: protege a los marineros y es el creador de los caballos.",
          "Es representado como un dios barbudo y maduro, siempre con su largo tridente formado por los Cíclopes con el que genera terremotos al golpearlo contra el suelo. También es retratado en un carro de oro tirado por hipocampos, criaturas divinas."
        ]
      },
      {
        titulo: "Referencias literarias",
        parrafos: [
          "Una referencia literaria de Poseidón en la que muestra su faceta más vengativa y autoridad sobre los mares y naturaleza es sus apariciones en la *Odisea* de Homero. En el canto V, 282-387 de la Odisea, Poseidón genera una tempestad al descubrir a Odiseo navegando a punto de escapar de la condena que le había impuesto después de que este dejara ciego a su hijo Polifemo. Enfurecido reúne las nubes, agita el mar con su tridente y provoca una violeta tempestad que destruyen la balsa de Odiseo. Este canto es una acertada representación de la construcción de nuestra prenda porque los bordados ondeantes evocan el movimiento del mar generado por la tormenta que Poseidón provoca y porque el azul marino oscuro trae al recuerdo la brutalidad y oscuridad de las tempestades. [3]"
        ]
      },
      {
        titulo: "Interpretación",
        parrafos: [
          "El diseño del abrigo de silueta alargada y estructura solemne simboliza la dualidad de Poseidón: la serenidad y belleza de los mares y la violencia de las tempestades. Aunque, más que representar solo al mar, el diseño pretende encarnar y transmitir el carácter divino e indomable del dios que impone su propia voluntad sobre los océanos."
        ]
      }
    ],
    fuentes: ["p3", "s6", "s7"]
  },

  {
    id: "atenea",
    nombre: "Atenea",
    lema: "LA ARMADURA DE LA SABIDURÍA",
    lemaNota: "",
    categoria: "Prendas",
    etiqueta: "Prenda",
    prenda: "chaqueta blanca con bordados dorados.",
    colores: "blanco y dorado.",
    materiales: "tejido de seda y bordados.",
    imagenes: { look: "assets/atenea-look.webp", pieza: "assets/atenea-pieza.webp" },
    secciones: [
      {
        titulo: "Diseño y confección",
        parrafos: [
          "La prenda diseñada para Atenea es una chaqueta blanca decorada con bordados dorados que recorren las solapas, los hombros y distintas partes de su estructura. El diseño combina elegancia y fuerza, dos características que podemos relacionar con esta diosa. La forma estructurada de la chaqueta recuerda a una armadura, mientras que los detalles dorados evocan los elementos metálicos de la vestimenta de una guerrera. El blanco aporta luminosidad y equilibrio, mientras que el dorado transmite autoridad y poder. No se trata de una reproducción literal de la vestimenta antigua de Atenea, sino de una adaptación actual de su imagen que conserva algunos de sus rasgos más reconocibles."
        ]
      },
      {
        titulo: "Contexto mitológico",
        parrafos: [
          "Atenea es una de las principales diosas de la mitología griega. Es hija de Zeus y Metis y, según el mito, nació de la cabeza de su padre completamente armada. Se relaciona con la sabiduría, la estrategia militar, las artes y la protección de las ciudades. A diferencia de Ares, que representa el aspecto más violento e impulsivo de la guerra, Atenea se vincula con la inteligencia, la planificación y la capacidad de tomar decisiones. Fue especialmente venerada en Atenas, ciudad de la que era protectora. Entre sus atributos más conocidos destacan el casco, la lanza, el escudo y la égida, además de la lechuza y el olivo. También mantiene una relación importante con las actividades artesanales, especialmente con el tejido y la elaboración de textiles."
        ]
      },
      {
        titulo: "Referencias literarias",
        parrafos: [
          "Una referencia literaria que nos ha llamado especialmente la atención aparece en las *Metamorfosis* de Ovidio, en el libro VI, versos 1-145. En este episodio se cuenta el enfrentamiento entre Atenea y Aracne, una joven tejedora que presume de tener más habilidad que la propia diosa. Atenea se presenta disfrazada de anciana y le aconseja que no desafíe a los dioses, pero Aracne no acepta la advertencia. Ambas realizan un tejido y, aunque el de Aracne demuestra una gran destreza, Atenea se enfurece por el contenido de su obra y termina transformándola en araña. Este mito resulta especialmente adecuado porque relaciona a Atenea con el tejido y las artes, pero también muestra su autoridad divina. [11]",
          "Además, la importancia del tejido en el culto de Atenea puede relacionarse con las Panateneas, la principal festividad de Atenas en honor a la diosa. Durante esta celebración se realizaba una procesión y se ofrecía a Atenea un peplo, una prenda textil elaborada para la divinidad. Este dato permite comprender que el tejido no era únicamente una actividad artesanal, sino que también tenía un valor religioso y simbólico."
        ]
      },
      {
        titulo: "Interpretación",
        parrafos: [
          "Al observar la chaqueta, nos parece interesante que el diseño no se limite a reproducir una armadura antigua, sino que utilice una prenda actual para transmitir el carácter de Atenea. Su estructura marcada recuerda a la protección de una guerrera, mientras que los bordados dorados refuerzan su autoridad y su condición divina. El mito de Aracne nos ha hecho pensar, además, en la importancia del tejido como forma de expresión artística y no solamente como una actividad práctica. Así, la chaqueta reúne dos dimensiones fundamentales de la diosa: la fuerza estratégica y la inteligencia creativa."
        ]
      }
    ],
    fuentes: ["p11", "s8"]
  },

  {
    id: "apolo",
    nombre: "Apolo",
    lema: "EL RESPLANDOR DE LA ARMONÍA",
    lemaNota: "",
    categoria: "Prendas",
    etiqueta: "Prenda",
    prenda: "camisa blanca con bordados dorados de motivos solares.",
    colores: "blanco y dorado.",
    materiales: "tejido de seda y bordados.",
    imagenes: { look: "assets/apolo-look.webp", pieza: "assets/apolo-pieza.webp" },
    secciones: [
      {
        titulo: "Diseño y confección",
        parrafos: [
          "La prenda diseñada para Apolo es una camisa blanca decorada con bordados dorados que representan motivos solares. Los adornos se distribuyen por la parte delantera y la espalda, donde destaca especialmente un motivo circular que recuerda al Sol y a sus rayos. El diseño transmite luminosidad y elegancia, características que relacionamos con este dios. El blanco aporta claridad y equilibrio, mientras que el dorado convierte los bordados en el elemento protagonista de la prenda. La elección de estos motivos permite relacionar directamente la camisa con la luz y con la identificación solar de Apolo. No se trata de una reproducción de una vestimenta antigua concreta, sino de una interpretación moderna de su simbología."
        ]
      },
      {
        titulo: "Contexto mitológico",
        parrafos: [
          "Apolo es hijo de Zeus y Leto y hermano gemelo de Artemisa. Es una divinidad con funciones muy diversas: se relaciona con la música, la poesía, las artes, la profecía y la luz. Uno de sus atributos más conocidos es la lira, instrumento con el que suele aparecer representado y que lo vincula con la música y la armonía. También se le relaciona con el laurel, especialmente a partir del mito de Dafne. Uno de sus santuarios más importantes se encontraba en Delfos, donde estaba su famoso oráculo, al que acudían los griegos para consultar el futuro. Aunque en la tradición griega Apolo se relacionaba principalmente con la música, la profecía y las artes, con el tiempo también se identificó con Helios, la divinidad solar. Esta asociación explica que la luz y los motivos relacionados con el Sol se hayan convertido en elementos habituales de su representación."
        ]
      },
      {
        titulo: "Referencias literarias",
        parrafos: [
          "Una referencia literaria interesante aparece en las *Metamorfosis* de Ovidio, libro I, versos 452-567, donde se cuenta el mito de Apolo y Dafne. Apolo se burla de Cupido por utilizar el arco y las flechas, y este decide vengarse disparando dos flechas: una provoca el amor en Apolo y otra el rechazo en Dafne. El dios se enamora de ella, pero Dafne huye y pide ayuda a su padre, el dios-río Peneo, que la transforma en un laurel. Apolo, incapaz de recuperar a Dafne, convierte el laurel en su árbol sagrado. Este relato permite relacionar al dios con uno de sus atributos más conocidos y muestra cómo un episodio mitológico explica el origen de un símbolo asociado a él. [12]",
          "También encontramos una referencia a Apolo en *Amores* de Ovidio, libro I, poema 8, versos 59-60. En este poema, la anciana Dipsas aconseja a una joven sobre cómo obtener regalos de sus amantes y presenta a Apolo como modelo de éxito poético, asociado a la lira y a la inspiración artística. No se trata de un relato mitológico propiamente dicho, pero resulta interesante porque muestra cómo la figura de Apolo se utilizaba también para hablar de la poesía y la música. [13]"
        ]
      },
      {
        titulo: "Interpretación",
        parrafos: [
          "Lo que más nos llama la atención de esta prenda es la forma en la que utiliza los colores y los bordados para representar al dios. El blanco y el dorado transmiten luminosidad y armonía, mientras que los motivos solares permiten relacionarla con su identificación posterior con el Sol. Al investigar sobre Apolo, hemos descubierto que su importancia va mucho más allá de la luz, ya que también se relaciona con la música, la poesía y la profecía. Por eso, nos parece que la camisa representa bien su carácter: una divinidad en la que se unen la belleza, la inteligencia y la creación artística."
        ]
      }
    ],
    fuentes: ["p12", "p13"]
  },

  {
    id: "artemisa",
    nombre: "Artemisa",
    lema: "VESTIGIA",
    lemaNota: "Del latín, *vestigium* (huella o rastro)",
    categoria: "Calzado",
    etiqueta: "Prenda",
    prenda: "botas altas de color verde oscuro, con bordados dorados de motivos vegetales.",
    colores: "verde oscuro y dorado",
    materiales: "cuero y bordado",
    imagenes: { look: "assets/artemisa-look.webp", pieza: "assets/artemisa-pieza.webp" },
    secciones: [
      {
        titulo: "Diseño y confección",
        parrafos: [
          "La prenda diseñada para Artemisa son unas botas altas de color verde oscuro, decoradas con bordados dorados que recuerdan a las hojas y ramas de los árboles. Presentan un tacón y una estructura que cubre gran parte de la pierna, combinando elegancia y funcionalidad. Están confeccionadas en cuero, con aplicaciones bordadas en tonos dorados. El color verde recuerda a los bosques y a los espacios naturales en los que se desarrolla la actividad de la caza y los detalles vegetales refuerzan su relación con la naturaleza. Se han elegido unas botas como representación de esta diosa porque el calzado permite relacionarla con el movimiento, los desplazamientos por el bosque y la actividad de la caza."
        ]
      },
      {
        titulo: "Contexto mitológico",
        parrafos: [
          "Artemisa es una de las principales diosas de la mitología griega. Es hija de Zeus y Leto y hermana gemela de Apolo. Es conocida principalmente como la diosa de la caza, los animales salvajes y los espacios naturales, aunque también se relaciona con la protección de las jóvenes y la virginidad. Representa la independencia y la libertad, ya que decidió permanecer siempre virgen y alejada del matrimonio. A menudo aparece acompañada de ninfas y animales, especialmente ciervos. Sus atributos más conocidos son el arco, las flechas y el carcaj (donde guardaba sus flechas). En las representaciones artísticas antiguas aparece frecuentemente con una túnica corta, que facilitaba sus movimientos durante la caza. Esta característica nos parece especialmente importante porque establece una relación directa entre la diosa y la prenda elegida. También se la identifica con el ciervo y otros animales salvajes. [4]"
        ]
      },
      {
        titulo: "Referencias literarias",
        parrafos: [
          "Una referencia literaria que nos ha llamado especialmente la atención aparece en la *Metamorfosis* de Ovidio, libro III, versos 138-252, donde se cuenta el mito de Acteón y Diana, nombre romano de Artemisa. Acteón es un joven cazador que, durante una jornada de caza, llega accidentalmente al lugar donde la diosa se está bañando junto a sus ninfas. Al descubrirlo, Diana se enfurece y lo transforma en un ciervo, impidiendo que pueda comunicarse con sus compañeros. Finalmente, sus propios perros lo confunden con una presa y lo devoran. Este episodio nos parece especialmente adecuado porque muestra el carácter protector y severo de la diosa, así como su estrecha relación con los bosques y la caza. También permite comprender que Artemisa no es únicamente una divinidad vinculada a la naturaleza, sino que protege su espacio y establece límites que los mortales no deben sobrepasar. [5] Mito representado en *El baño de Diana, Pacecco de Rosa, siglo XVII.*",
          "Otra referencia muy interesante aparece en la *Eneida* de Virgilio, libro I, versos 314-337. En este episodio, Venus se presenta ante Eneas disfrazada de cazadora. Su apariencia recuerda a la de Diana, ya que lleva un arco, un carcaj y una vestimenta propia de una joven dedicada a la caza. Al verla, Eneas se pregunta si podría tratarse de la hermana de Febo, es decir, Artemisa (versos 327-329). Además, Venus menciona el uso del carcaj y del *cothurnus*, un tipo de calzado alto. Nos parece una referencia especialmente adecuada para nuestra prenda porque relaciona directamente la imagen de las botas con la representación literaria de una cazadora. Sin embargo, debemos señalar que quien aparece realmente en este episodio es Venus, no Diana. [6]"
        ]
      },
      {
        titulo: "Interpretación",
        parrafos: [
          "Elegimos las botas altas para representar a Artemisa en lugar de reproducir directamente alguno de sus atributos más conocidos ya que el calzado nos permite imaginar a la diosa recorriendo los bosques durante sus jornadas de caza. La vestimenta tradicional de Artemisa también estaba relacionada con la actividad de la caza, por lo que nos parece que esta pieza constituye una adaptación moderna de su imagen clásica, saliéndonos de lo que acostumbramos a ver en referencia a ella."
        ]
      }
    ],
    fuentes: ["p4", "p5", "p6", "s11"]
  },

  {
    id: "ares",
    nombre: "Ares",
    lema: "FERRUM ET PURPURA",
    lemaNota: "En latín: hierro y púrpura.",
    categoria: "Prendas",
    etiqueta: "Prenda",
    prenda: "chaleco-coraza de inspiración militar y capa larga.",
    colores: "granate, bronce, dorado, negro",
    materiales: "cuero, aplicaciones metálicas (bronce), terciopelo",
    imagenes: { look: "assets/ares-look.webp", pieza: "assets/ares-pieza.webp" },
    secciones: [
      {
        titulo: "Diseño y confección",
        parrafos: [
          "La prenda diseñada para Ares está formada por un chaleco-coraza de color oscuro, con acabados metálicos en tonos bronce y dorado, acompañado de una capa larga de color granate. El chaleco presenta una estructura rígida que reproduce la apariencia de una armadura, con diferentes placas que se adaptan a la forma del torso. Combina el cuero con aplicaciones metálicas (bronce). La capa, por su parte, presenta una caída amplia y una apariencia de tejido pesado, (terciopelo). El contraste entre la rigidez de la coraza y la fluidez de la capa aporta majestuosidad al conjunto. Los tonos oscuros y bronceados evocan las armaduras antiguas, mientras que el granate transmite intensidad y autoridad. Ambas piezas construyen una imagen de poder y fuerza, características que relacionamos directamente con Ares."
        ]
      },
      {
        titulo: "Contexto mitológico",
        parrafos: [
          "Ares es el dios griego de la guerra y es hijo de Zeus y Hera. Representa especialmente el aspecto más violento, impulsivo y destructivo de los enfrentamientos, a diferencia de Atenea, que se relaciona con la estrategia y la inteligencia militar. Ares destaca por su fuerza y su carácter combativo, aunque en algunos relatos aparece como una divinidad impulsiva y poco prudente. Su equivalente romano es Marte, que adquirió también una importante dimensión como protector de Roma. Algunos de sus atributos iconográficos son el casco, el escudo, la lanza y la armadura, elementos propios de un guerrero. Un aspecto especialmente interesante de su mitología es su relación amorosa con Afrodita, con quien tuvo varios hijos, entre ellos Deimos, Fobos y Harmonía. [7]"
        ]
      },
      {
        titulo: "Referencias literarias",
        parrafos: [
          "Una referencia literaria que nos ha parecido especialmente interesante aparece en la *Metamorfosis* de Ovidio, libro IV, versos 167-189. En este episodio se cuenta la relación amorosa entre Marte, nombre romano de Ares, y Venus, equivalente de Afrodita. El dios Sol descubre la relación entre ambos y se lo comunica a Vulcano, esposo de Venus. Este, enfurecido, prepara una trampa con una red invisible para sorprender a los amantes. Cuando los dos quedan atrapados, Vulcano llama a las demás divinidades para que presencien la situación, provocando las burlas de los dioses. Este episodio nos parece especialmente interesante porque presenta una faceta diferente de Ares: en lugar de aparecer como un dios dedicado exclusivamente a la guerra, se muestra como un personaje relacionado con el amor. Además, permite establecer una conexión directa entre Ares y Afrodita, dos de las divinidades que aparecen representadas en nuestra colección. [8]",
          "En la *Eneida* de Virgilio encontramos también la importancia de Marte dentro de la tradición romana, especialmente por su relación con los orígenes míticos de Roma y con la figura de Rómulo. Esta conexión resulta interesante porque muestra cómo el dios griego Ares, a través de su equivalente romano, adquiere una dimensión especialmente importante en la identidad y la historia legendaria de Roma."
        ]
      },
      {
        titulo: "Interpretación",
        parrafos: [
          "Esta prenda representa especialmente bien la imagen tradicional de Ares. Su estructura recuerda a las armaduras de los antiguos guerreros y la capa granate aporta majestuosidad y autoridad."
        ]
      }
    ],
    fuentes: ["p7", "p8", "s12", "s13"]
  },

  {
    id: "afrodita",
    nombre: "Afrodita",
    lema: "FLORES DE CHIPRE",
    lemaNota: "Referencia a Chipre, isla vinculada al nacimiento y al culto de Afrodita.",
    categoria: "Complementos",
    etiqueta: "Prenda",
    prenda: "bolso rosa empolvado decorado con grandes aplicaciones florales y asas doradas.",
    colores: "rosa, dorado",
    materiales: "rosas, cuero",
    imagenes: { look: "assets/afrodita-look.webp", pieza: "assets/afrodita-pieza.webp" },
    secciones: [
      {
        titulo: "Diseño y confección",
        parrafos: [
          "La prenda diseñada para Afrodita es un bolso de estructura rectangular y color rosa empolvado, decorado en su parte delantera con grandes rosas en relieve. Presenta unas asas rígidas de color dorado que aportan un acabado elegante. Está confeccionado con cuero y rosas. El diseño combina la sencillez de la forma del bolso con el volumen de las flores, que se convierten en el elemento principal de la pieza. El color rosa transmite delicadeza, romanticismo y belleza, mientras que las rosas recuerdan al amor y al deseo asociados a Afrodita. Los detalles dorados aportan luminosidad y riqueza al conjunto. Esta prenda permite relacionar a la diosa con el mundo de la belleza, los adornos y los objetos personales."
        ]
      },
      {
        titulo: "Contexto mitológico",
        parrafos: [
          "Afrodita es la diosa griega del amor, la belleza y el deseo. Existen dos tradiciones principales sobre su nacimiento. Según Hesíodo, en su *Teogonía* (hay un clásico sobre esto en RTVE, 2022), nació de la espuma del mar que se formó alrededor de los restos de Urano y llegó a las costas de Citera y Chipre. Este episodio aparece en los versos 188-206. Sin embargo, en la tradición de Homero aparece como hija de Zeus y Dione, como se cuenta en la *Ilíada*, libro V. Esta diferencia muestra que la mitología griega no siempre presenta una única versión de los orígenes de sus divinidades. Afrodita tiene una gran influencia sobre los dioses y los mortales, ya que puede provocar el amor y el deseo. Su equivalente romano es Venus. Entre sus atributos destacan las palomas, las conchas marinas, los espejos y las joyas, elementos relacionados con la belleza, el adorno y su nacimiento marino. También se la relaciona con Eros, dios del amor, que aparece frecuentemente como su acompañante. Las flores se asocian tradicionalmente con su figura, por lo que los adornos florales del bolso permiten establecer una relación visual con la diosa. [9 y 10]"
        ]
      },
      {
        titulo: "Referencias literarias",
        parrafos: [
          "Una referencia literaria que nos ha parecido especialmente interesante aparece en las *Metamorfosis* de Ovidio, libro X, donde se cuenta el mito de Venus y Adonis. Venus se enamora de Adonis por una flecha de Cupido y decide acompañarlo durante sus jornadas de caza, intentando protegerlo de los peligros. En este relato, Venus adopta una vestimenta semejante a la de Diana, lo que permite relacionarla con Artemisa. Sin embargo, Adonis muere durante una cacería y Venus transforma su sangre en una flor, identificada tradicionalmente con la anémona. Este mito nos parece interesante porque relaciona a Afrodita con el amor, la naturaleza y la belleza de las flores. [8]",
          "También hemos encontrado una referencia muy importante en la *Eneida* de Virgilio, libro I, versos 314-417. En este episodio, Venus aparece ante su hijo Eneas disfrazada de cazadora y lo ayuda a comprender dónde se encuentra después de su llegada a las costas de Cartago. La diosa se preocupa por su hijo y lo protege durante su viaje, ya que su destino es llegar a Italia y convertirse en antepasado del pueblo romano. Esta aparición nos parece especialmente interesante porque muestra una faceta maternal de Afrodita que va más allá de su relación con el amor y la belleza. Además, como hemos explicado en la entrada de Artemisa, Venus adopta una apariencia semejante a la de Diana, por lo que ambos diseños pueden relacionarse mediante este episodio. [6]"
        ]
      },
      {
        titulo: "Interpretación",
        parrafos: [
          "El bolso representa a Afrodita mediante la combinación de los tonos rosados, las formas delicadas y los adornos florales. Las rosas en relieve son el elemento más llamativo del diseño, ya que recuerdan directamente al amor y la belleza asociados a la diosa. El poder de Afrodita no se limita a representar la belleza física, sino que también está relacionado con el deseo, las emociones y la capacidad de despertar el amor. Por eso, creemos que el bolso consigue representar su carácter a través de un objeto relacionado con el adorno y la belleza."
        ]
      }
    ],
    fuentes: ["p6", "p8", "p9", "p10", "s14", "s15", "s16"]
  },

  {
    id: "demeter",
    nombre: "Deméter",
    lema: "LA ABUNDANCIA DE LA TIERRA",
    lemaNota: "",
    categoria: "Complementos",
    etiqueta: "Complemento",
    prenda: "collar dorado con motivos vegetales y pendientes a juego.",
    colores: "dorado.",
    materiales: "metal dorado y ornamentación vegetal.",
    imagenes: { look: "assets/demeter-look.webp", pieza: "assets/demeter-pieza.webp" },
    secciones: [
      {
        titulo: "Diseño y confección",
        parrafos: [
          "En el diseño de Deméter, los elementos elegidos para representar a la diosa son un conjunto de joyas formado por un collar dorado de motivos vegetales y unos pendientes a juego. El collar presenta una composición de hojas y ramas que se extiende alrededor del cuello, mientras que los pendientes mantienen el mismo lenguaje decorativo y completan el conjunto. La elección de estas piezas permite representar a Deméter a través de su relación con la naturaleza, la fertilidad de la tierra y las cosechas. Los motivos vegetales evocan el crecimiento de las plantas y la abundancia de los campos, mientras que el color dorado puede relacionarse con el trigo cuando alcanza su madurez y está listo para ser recogido."
        ]
      },
      {
        titulo: "Contexto mitológico",
        parrafos: [
          "Deméter es la diosa griega de la agricultura, de la tierra cultivada y de los cereales. Es hija de Crono y Rea y hermana de Zeus. Su figura está estrechamente relacionada con la capacidad de la tierra para producir alimentos y garantizar la continuidad de la vida. Entre sus atributos más habituales destacan las espigas de trigo y la antorcha. Su mito más conocido es el de su hija Perséfone, que fue raptada por Hades y llevada al inframundo. Deméter, desesperada por su desaparición, la buscó por todas partes y dejó de cuidar los cultivos, provocando que la tierra perdiera su fertilidad. Finalmente, Zeus intervino y estableció que Perséfone pasara una parte del año con su madre y otra con Hades. La alternancia entre la presencia y la ausencia de Perséfone se relacionó tradicionalmente con el ciclo de las estaciones y los cambios de la naturaleza."
        ]
      },
      {
        titulo: "Referencias literarias",
        parrafos: [
          "Una referencia literaria importante aparece en las *Metamorfosis* de Ovidio, libro V, versos 341-571. En este pasaje, la Musa Calíope cuenta la historia de Ceres y Proserpina, los nombres romanos de Deméter y Perséfone. Ovidio presenta a Ceres como la diosa que enseñó a los seres humanos la agricultura y les proporcionó los alimentos. Después narra el rapto de Proserpina, la búsqueda de Ceres y el acuerdo que permite a su hija regresar junto a ella durante una parte del año. Este episodio resulta especialmente interesante porque relaciona la agricultura con la vida familiar y con el ciclo de la naturaleza. También permite comprender por qué la vegetación y los cereales son elementos tan importantes en la representación de la diosa. [14]",
          "Además, encontramos una referencia a Ceres en la *Aulularia* de Plauto. En el prólogo, el Lar familiar menciona que el joven Licónides ha cometido una agresión contra la hija de Euclión durante las celebraciones nocturnas de Ceres, expresadas mediante la fórmula latina *Cereris vigiliis* (verso 36). Se trata de una alusión breve que no desarrolla el mito de Deméter ni describe sus atributos, pero permite relacionar a la diosa con las festividades religiosas romanas. Es interesante que una divinidad vinculada a la agricultura aparezca también en una comedia latina, porque muestra cómo el culto y las celebraciones religiosas formaban parte de la vida cotidiana. [15]"
        ]
      },
      {
        titulo: "Interpretación",
        parrafos: [
          "Al observar el collar y los pendientes, nos parece que el diseño consigue representar a Deméter sin recurrir a una vestimenta completa ni a sus atributos más evidentes. Las hojas y ramas convierten las joyas en una referencia visual a la vegetación, mientras que el dorado recuerda a la riqueza de las cosechas. Nos ha llamado especialmente la atención que unos complementos puedan transmitir una idea tan amplia como la fertilidad de la tierra. El mito de Perséfone nos ha permitido comprender que, para los antiguos, la agricultura no era solamente una actividad económica, sino que también estaba relacionada con los ciclos de la vida y con la explicación del funcionamiento de la naturaleza."
        ]
      }
    ],
    fuentes: ["p14", "p15", "s17"]
  },

  {
    id: "hermes",
    nombre: "Hermes",
    lema: "EL MENSAJERO DE LOS DIOSES",
    lemaNota: "",
    categoria: "Complementos",
    etiqueta: "Complemento",
    prenda: "paraguas claro decorado con motivos vegetales y detalles dorados.",
    colores: "blanco, beige y dorado.",
    materiales: "tejido estampado y detalles decorativos dorados.",
    imagenes: { look: "assets/hermes-look.webp", pieza: "assets/hermes-pieza.webp" },
    secciones: [
      {
        titulo: "Diseño y confección",
        parrafos: [
          "En el diseño de Hermes, el elemento elegido para representar al dios es un paraguas de color claro, decorado con motivos vegetales y detalles dorados. Se trata de un complemento diferente de las prendas de vestir que aparecen en los otros diseños, pero precisamente por eso permite plantear una interpretación más original de su figura. El paraguas es un objeto asociado a los desplazamientos y puede entenderse como un elemento que acompaña y protege a quien viaja. Esta idea permite relacionarlo con Hermes, una divinidad vinculada a los caminos, los viajeros y la comunicación. Los motivos decorativos y los detalles dorados aportan elegancia al complemento y mantienen la relación visual con el mundo divino. Es importante señalar que el paraguas no es un atributo de Hermes en la Antigüedad, sino una reinterpretación moderna que utiliza un objeto cotidiano para expresar algunas de las funciones del dios."
        ]
      },
      {
        titulo: "Contexto mitológico",
        parrafos: [
          "Hermes es hijo de Zeus y la ninfa Maya. Es conocido principalmente como el mensajero de los dioses y como intermediario entre el mundo divino y el humano. También es protector de los viajeros y los comerciantes, y desempeña la función de psicopompo, es decir, guía las almas de los difuntos en su camino hacia el inframundo. Su figura está relacionada con el movimiento, la rapidez y la comunicación. Entre sus atributos tradicionales destacan las sandalias aladas, el pétaso —un sombrero asociado a los viajeros— y el caduceo, una vara que suele representarse con dos serpientes entrelazadas. Estos elementos permiten reconocerlo como una divinidad que se desplaza entre distintos espacios y que conecta a los dioses con los mortales. [10]"
        ]
      },
      {
        titulo: "Referencias literarias",
        parrafos: [
          "Una referencia literaria que nos ha parecido especialmente interesante aparece en la *Eneida* de Virgilio, libro IV, versos 219-278. En este episodio, Júpiter envía a Mercurio, el equivalente romano de Hermes, para que recuerde a Eneas que debe abandonar Cartago y continuar su viaje hacia Italia. Mercurio recibe el encargo de los dioses y se desplaza hasta encontrar al héroe para transmitirle el mensaje. El episodio muestra de manera clara su función como mensajero y su papel como intermediario entre la voluntad divina y las acciones humanas. Además, la intervención de Mercurio tiene consecuencias importantes para el desarrollo de la historia, ya que provoca que Eneas retome el camino que le corresponde seguir. [6]"
        ]
      },
      {
        titulo: "Interpretación",
        parrafos: [
          "Esta referencia permite establecer una relación entre el complemento y la función del dios. El paraguas no reproduce las sandalias aladas ni el caduceo, pero puede interpretarse como un objeto que acompaña a una persona durante sus desplazamientos y les ofrece protección frente a las condiciones del exterior. De esta manera, el diseño traslada al presente la idea de Hermes como protector de quienes están en camino. También nos parece interesante que se haya elegido un complemento cotidiano en lugar de una prenda clásica, porque demuestra que la representación de un personaje mitológico no tiene por qué limitarse a reproducir sus atributos tradicionales. El paraguas adquiere así un significado simbólico: representa el viaje, el acompañamiento y la protección, aspectos que permiten relacionarlo con la personalidad y las funciones de Hermes."
        ]
      }
    ],
    fuentes: ["p6", "p10", "p16", "s10"]
  }
];
