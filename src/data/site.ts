export const site = {
  nombre: 'MOREZU',
  lema: 'Donde el amor toma forma en cada vela',
  whatsapp: '573185580320',            
  whatsappVisible: '318 558 0320',
  instagram: 'morezu_oficial',
};

export const waLink = (mensaje?: string) =>
  `https://wa.me/${site.whatsapp}` + (mensaje ? `?text=${encodeURIComponent(mensaje)}` : '');

export const igLink = `https://instagram.com/${site.instagram}`;
