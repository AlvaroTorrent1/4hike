export type Product = {
  slug: string;
  name: { es: string; en: string; nl: string };
  tagline: { es: string; en: string; nl: string };
  description: { es: string; en: string; nl: string };
  directAnswer: { es: string; en: string; nl: string };
  price: number;
  currency: string;
  image: string;
  category: string;
  buyOnline: boolean;
  dealerOnly: boolean;
  stripePriceId?: string;
  featured: boolean;
  specs: { label: { es: string; en: string; nl: string }; value: string }[];
};

export const products: Product[] = [
  {
    slug: "la-concha-marbella",
    name: { es: "La Concha (Marbella)", en: "La Concha (Marbella)", nl: "La Concha (Marbella)" },
    tagline: {
      es: "Cumbre emblematica sobre el Mediterraneo",
      en: "Iconic summit above the Mediterranean",
      nl: "Iconische top boven de Middellandse Zee",
    },
    description: {
      es: "Ruta circular desde Ojen o desde el refugio de Juanar hasta la cima de La Concha (1215 m). Vistas al estrecho, la costa y el Mediterraneo. Dificultad media, 5-6 horas, ideal para grupos con buen ritmo.",
      en: "Circular route from Ojen or Juanar refuge to the summit of La Concha (1215 m). Views over the strait, the coast and the Mediterranean. Medium difficulty, 5-6 hours, ideal for groups with a good pace.",
      nl: "Rondroute vanuit Ojen of de Juanar-schuilhut naar de top van La Concha (1215 m). Uitzicht over de straat, de kust en de Middellandse Zee. Gemiddelde moeilijkheidsgraad, 5-6 uur, ideaal voor groepen met een goed tempo.",
    },
    directAnswer: {
      es: "La Concha es la montana mas reconocible de Marbella con 1215 metros. La ruta desde Ojen ofrece vistas excepcionales al Mediterraneo, Gibraltar y Africa en dias claros. Perfecta para grupos de nivel medio con guia local.",
      en: "La Concha is Marbella's most recognisable peak at 1215 metres. The route from Ojen offers exceptional views of the Mediterranean, Gibraltar and Africa on clear days. Perfect for medium-level groups with a local guide.",
      nl: "La Concha is de meest herkenbare berg van Marbella met 1215 meter. De route vanuit Ojen biedt uitzonderlijk uitzicht op de Middellandse Zee, Gibraltar en Afrika op heldere dagen. Perfect voor groepen van gemiddeld niveau met een lokale gids.",
    },
    price: 45,
    currency: "EUR",
    image: "/106205682Master.jpg",
    category: "rutas",
    buyOnline: true,
    dealerOnly: false,
    stripePriceId: "price_la_concha_marbella",
    featured: true,
    specs: [
      { label: { es: "Distancia", en: "Distance", nl: "Afstand" }, value: "14 km" },
      { label: { es: "Desnivel", en: "Elevation", nl: "Hoogteverschil" }, value: "+950 m" },
      { label: { es: "Duracion", en: "Duration", nl: "Duur" }, value: "5-6 h" },
      { label: { es: "Dificultad", en: "Difficulty", nl: "Moeilijkheidsgraad" }, value: "Media" },
    ],
  },
  {
    slug: "caminito-del-rey",
    name: { es: "Caminito del Rey", en: "Caminito del Rey", nl: "Caminito del Rey" },
    tagline: {
      es: "El sendero mas espectacular de Andalucia",
      en: "The most spectacular trail in Andalusia",
      nl: "Het meest spectaculaire pad van Andalusie",
    },
    description: {
      es: "Recorrido lineal por las pasarelas del desfiladero de los Gaitanes, entre Ardales y El Chorro. Vias ferradas, puentes colgantes y paredes verticales de caliza. Salida organizada desde Marbella con transporte incluido.",
      en: "Linear route along the boardwalks of the Gaitanes gorge, between Ardales and El Chorro. Via ferrata sections, suspension bridges and vertical limestone walls. Organised departure from Marbella with transport included.",
      nl: "Lineaire route langs de loopbruggen van de Gaitanes-kloof, tussen Ardales en El Chorro. Via ferrata-secties, hangbruggen en verticale kalkstenen wanden. Georganiseerd vertrek vanuit Marbella met vervoer inbegrepen.",
    },
    directAnswer: {
      es: "El Caminito del Rey es una ruta lineal de 7,7 km por el desfiladero de los Gaitanes en Malaga. Famoso por sus pasarelas sobre el vacio, combina historia, geologia y paisaje unico. Lo organizamos con transporte desde Marbella y guia local.",
      en: "Caminito del Rey is a 7.7 km linear route through the Gaitanes gorge in Malaga. Famous for its boardwalks over the void, it combines history, geology and a unique landscape. We organise it with transport from Marbella and a local guide.",
      nl: "Caminito del Rey is een lineaire route van 7,7 km door de Gaitanes-kloof in Malaga. Beroemd om zijn loopbruggen boven de diepte, combineert het geschiedenis, geologie en een uniek landschap. Wij organiseren het met vervoer vanuit Marbella en een lokale gids.",
    },
    price: 65,
    currency: "EUR",
    image: "/Caminito-del-Rey-Malaga-Apartamentos-Mediterraneo-Real-Fuengirola.jpg",
    category: "rutas",
    buyOnline: true,
    dealerOnly: false,
    stripePriceId: "price_caminito_del_rey",
    featured: true,
    specs: [
      { label: { es: "Distancia", en: "Distance", nl: "Afstand" }, value: "7,7 km" },
      { label: { es: "Desnivel", en: "Elevation", nl: "Hoogteverschil" }, value: "+300 m" },
      { label: { es: "Duracion", en: "Duration", nl: "Duur" }, value: "3-4 h" },
      { label: { es: "Dificultad", en: "Difficulty", nl: "Moeilijkheidsgraad" }, value: "Baja-Media" },
    ],
  },
  {
    slug: "descenso-benahavis",
    name: { es: "Descenso de Benahavis", en: "Benahavis Canyon", nl: "Benahavis Kloof" },
    tagline: {
      es: "Barranquismo en el canon del rio Verde",
      en: "Canyoning in the Rio Verde gorge",
      nl: "Canyoning in de Rio Verde-kloof",
    },
    description: {
      es: "Descenso de barrancos por el canon del rio Verde en Benahavis. Saltos, toboganes naturales y rapeles en aguas cristalinas. Actividad guiada con material tecnico incluido, apta para grupos sin experiencia previa.",
      en: "Canyon descent through the Rio Verde gorge in Benahavis. Jumps, natural slides and abseils in crystal-clear water. Guided activity with technical gear included, suitable for groups with no prior experience.",
      nl: "Kloofafdaling door de Rio Verde-kloof in Benahavis. Sprongen, natuurlijke glijbanen en rappels in helder water. Begeleide activiteit met technische uitrusting inbegrepen, geschikt voor groepen zonder voorervaring.",
    },
    directAnswer: {
      es: "El descenso de barrancos en Benahavis transcurre por el canon del rio Verde, uno de los mejores barrancos de la provincia de Malaga. Combinamos rapeles, saltos y natacion en pozas de agua verde esmeralda. Organizamos la salida desde Marbella con todo el equipo incluido.",
      en: "The canyoning descent in Benahavis runs through the Rio Verde gorge, one of the best canyons in Malaga province. We combine abseils, jumps and swimming in emerald-green pools. We organise the trip from Marbella with all equipment included.",
      nl: "De kloofafdaling in Benahavis loopt door de Rio Verde-kloof, een van de beste kloven in de provincie Malaga. We combineren rappels, sprongen en zwemmen in smaragdgroene poelen. Wij organiseren de trip vanuit Marbella met alle uitrusting inbegrepen.",
    },
    price: 55,
    currency: "EUR",
    image: "/canyoning-marbella-level.jpg",
    category: "aventura",
    buyOnline: true,
    dealerOnly: false,
    stripePriceId: "price_descenso_benahavis",
    featured: true,
    specs: [
      { label: { es: "Duracion", en: "Duration", nl: "Duur" }, value: "4-5 h" },
      { label: { es: "Dificultad", en: "Difficulty", nl: "Moeilijkheidsgraad" }, value: "Baja-Media" },
      { label: { es: "Minimo", en: "Min. group", nl: "Min. groep" }, value: "4 personas" },
      { label: { es: "Equipo", en: "Gear", nl: "Uitrusting" }, value: "Incluido" },
    ],
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getFeaturedProducts() {
  return products.filter((p) => p.featured);
}
