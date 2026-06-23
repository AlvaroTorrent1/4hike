export type Guide = {
  slug: string;
  title: { es: string; en: string; nl: string };
  excerpt: { es: string; en: string; nl: string };
  directAnswer: { es: string; en: string; nl: string };
  body: { es: string; en: string; nl: string };
  image: string;
  publishedAt: string;
  readMinutes: number;
  category: string;
};

export const guides: Guide[] = [
  {
    slug: "organizar-mochila-alta-montana",
    title: {
      es: "Como organizar la mochila para alta montana",
      en: "How to organize your pack for high mountains",
      nl: "Hoe je je rugzak organiseert voor hooggebergte",
    },
    excerpt: {
      es: "Sistema de capas y zonas de acceso para travesias de 2-5 dias.",
      en: "Layer system and access zones for 2-5 day traverses.",
      nl: "Laagsysteem en toegangszones voor tochten van 2-5 dagen.",
    },
    directAnswer: {
      es: "Organizar una mochila de alta montana requiere tres zonas: acceso inmediato (capas, agua, mapa), acceso medio (comida, botiquin) y fondo (saco, ropa de campamento). El peso debe concentrarse cerca de la espalda y a media altura.",
      en: "Organizing a high mountain pack requires three zones: immediate access (layers, water, map), mid access (food, first aid) and bottom (sleeping bag, camp clothes). Weight should sit close to your back at mid height.",
      nl: "Een rugzak voor het hooggebergte organiseer je in drie zones: directe toegang (lagen, water, kaart), middelste toegang (eten, EHBO) en bodem (slaapzak, kampkleding). Het gewicht moet dicht bij je rug en op middelhoge positie zitten.",
    },
    body: {
      es: "En travesias por encima de 2.500 m, cada parada para buscar material cuesta energia y tiempo. El sistema de tres zonas reduce las aperturas de la mochila en un 60% segun nuestras pruebas de campo.\n\nLa zona superior debe contener lo que usaras en la proxima hora: capa termica, gorro, guantes, barra energetica. La zona media alberga el botiquin, la comida del dia y el material de navegacion. El fondo guarda el saco, la ropa de acampada y lo que no necesitaras hasta el refugio.\n\nLos organizadores modulares permiten extraer una zona completa sin desestabilizar el resto. En terreno tecnico, esto se traduce en menos perdida de equilibrio al buscar material.",
      en: "On traverses above 2,500 m, every stop to search for gear costs energy and time. The three-zone system reduces pack openings by 60% in our field tests.\n\nThe top zone holds what you'll use in the next hour: thermal layer, hat, gloves, energy bar. The middle zone stores first aid, day's food and navigation gear. The bottom holds sleeping bag, camp clothes and items you won't need until the hut.\n\nModular organizers let you pull out a complete zone without destabilizing the rest. On technical terrain, this means less balance loss when searching for gear.",
      nl: "Op tochten boven 2.500 m kost elke stop om materiaal te zoeken energie en tijd. Het systeem met drie zones vermindert het openen van de rugzak met 60% in onze veldtesten.\n\nDe bovenste zone bevat wat je in het komende uur nodig hebt: thermische laag, muts, handschoenen, energiereep. De middelste zone bevat EHBO, dagvoeding en navigatiemateriaal. Onderaan bewaar je slaapzak, kampkleding en spullen die je pas in de hut nodig hebt.\n\nMet modulaire organizers kun je een volledige zone eruit halen zonder de rest uit balans te brengen. Op technisch terrein betekent dat minder evenwichtsverlies tijdens het zoeken naar materiaal.",
    },
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80",
    publishedAt: "2026-03-15",
    readMinutes: 8,
    category: "organization",
  },
  {
    slug: "equipo-minimo-invierno",
    title: {
      es: "Equipo minimo para travesia invernal",
      en: "Minimum gear for winter traverse",
      nl: "Minimale uitrusting voor een wintertocht",
    },
    excerpt: {
      es: "Lista verificada para condiciones bajo -10 C con carga completa.",
      en: "Verified list for conditions below -10 C with full load.",
      nl: "Gecontroleerde lijst voor omstandigheden onder -10 C met volledige bepakking.",
    },
    directAnswer: {
      es: "Una travesia invernal segura requiere capas termicas modulares, sistema de navegacion redundante, botiquin ampliado y organizacion que permita acceder a capas sin detener el grupo mas de 90 segundos.",
      en: "A safe winter traverse requires modular thermal layers, redundant navigation, extended first aid and organization allowing layer changes without stopping the group for more than 90 seconds.",
      nl: "Een veilige wintertocht vereist modulaire warme lagen, redundante navigatie, uitgebreide EHBO en een organisatie waarmee je lagen kunt wisselen zonder de groep langer dan 90 seconden stil te zetten.",
    },
    body: {
      es: "El invierno en alta montana no perdona la desorganizacion. Cada minuto expuesto al viento mientras buscas guantes puede marcar la diferencia entre continuar o retornar.\n\nPrioriza organizadores con apertura rapida para capas superiores. Separa el material de emergencia (cobija termica, frontal de repuesto) del material de uso frecuente. Marca visualmente las bolsas por funcion: rojo para emergencia, azul para nutricion, verde para capas.",
      en: "Winter in high mountains doesn't forgive disorganization. Every minute exposed to wind while searching for gloves can mean the difference between continuing or turning back.\n\nPrioritize quick-open organizers for upper layers. Separate emergency gear (emergency blanket, spare headlamp) from frequent-use items. Visually mark pouches by function: red for emergency, blue for nutrition, green for layers.",
      nl: "De winter in het hooggebergte vergeeft geen wanorde. Elke minuut in de wind terwijl je handschoenen zoekt, kan het verschil maken tussen doorgaan of omkeren.\n\nGeef prioriteit aan organizers die snel openen voor bovenlagen. Scheid noodmateriaal (reddingsdeken, reservelamp) van veelgebruikte spullen. Markeer zakjes visueel per functie: rood voor nood, blauw voor voeding, groen voor lagen.",
    },
    image:
      "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=1200&q=80",
    publishedAt: "2026-02-20",
    readMinutes: 6,
    category: "gear",
  },
];

export function getGuide(slug: string) {
  return guides.find((g) => g.slug === slug);
}
