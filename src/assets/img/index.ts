/**
 * Immagini statiche del sito (provvisorie, generate con AI in attesa delle foto
 * reali del cliente). Per sostituirle basta sovrascrivere il file .jpg con lo stesso
 * nome: Astro genera in automatico le versioni AVIF/WebP ridimensionate.
 * Le foto dei lavori svolti si caricano invece dal gestionale e devono essere reali.
 */
import hero from './hero.jpg';
import about from './about.jpg';
import interior from './interior.jpg';
import energy from './energy.jpg';
import bathroom from './bathroom.jpg';
import roof from './roof.jpg';
import drywall from './drywall.jpg';
import painting from './painting.jpg';
import facade from './facade.jpg';
import lifeline from './lifeline.jpg';

export const images = { hero, about, interior, energy, bathroom, roof, drywall, painting, facade, lifeline } as const;
export type ImageKey = keyof typeof images;
