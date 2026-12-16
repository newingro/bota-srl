/**
 * Lavori reali di Bota s.r.l. con le foto di cantiere (prima / durante / dopo).
 * Vengono inseriti nel database UNA sola volta (vedi seedWorks in src/lib/db.ts) e da quel
 * momento si gestiscono dal gestionale come gli altri lavori. Per privacy: solo la città,
 * mai l'indirizzo; le foto in public/foto-lavori sono senza dati EXIF/GPS.
 */
export type SeedImage = { phase: string; alt: string; width: number; height: number; variants: { w: number; h: number; url: string }[] };
export type SeedWork = {
  slug: string; title: string; service: string; location: string; year: string; featured: number; sort: number;
  summary: string; challenge: string; solution: string; result: string; seo_title: string; seo_description: string;
  /** Indice (da 0) della foto di copertina in images */
  cover: number;
  images: SeedImage[];
};

/** Cambiare questo valore per inserire lavori aggiunti a questo file (quelli già presenti non vengono toccati). */
export const SEED_VERSION = "2026-12-16";

export const SEED_WORKS: SeedWork[] = [
  {
    "slug": "attico-con-veranda-sesto-fiorentino",
    "title": "Ristrutturazione completa di un attico con veranda",
    "service": "Ristrutturazione chiavi in mano",
    "location": "Sesto Fiorentino",
    "year": "2021–2023",
    "featured": 1,
    "summary": "Un attico datato trasformato in una casa luminosa e moderna: nuove strutture in cemento armato, veranda in acciaio resa abitabile, impianti rifatti, open space con cucina, camino con librerie su misura e due bagni nuovi.",
    "challenge": "L'attico era rimasto fermo a molti anni fa: ambienti chiusi e scuri, un vecchio camino annerito dal fumo, impianti da rifare e una veranda poco sfruttabile. Per creare spazi aperti bisognava intervenire anche sulle strutture.",
    "solution": "Abbiamo puntellato e realizzato nuove travi in cemento armato per allargare le aperture, demolito le vecchie tramezze e rifatto gli impianti elettrico e idraulico. La veranda è stata ricostruita con una nuova struttura in acciaio e chiusa con vetrate. All'interno abbiamo realizzato contropareti, nicchie e librerie in cartongesso, il nuovo vano scala e due bagni completi.",
    "result": "Oggi l'attico è un open space con cucina, zona pranzo e soggiorno raccolto intorno al camino, incorniciato da librerie su misura e luci a incasso. La veranda è diventata un ambiente abitabile tutto l'anno e i due bagni nuovi hanno sanitari sospesi e docce in cristallo.",
    "seo_title": "Ristrutturazione attico con veranda a Sesto Fiorentino",
    "seo_description": "Attico ristrutturato a Sesto Fiorentino da Bota s.r.l.: nuove travi in cemento armato, veranda in acciaio, impianti, cartongesso su misura e due bagni nuovi.",
    "sort": 1,
    "cover": 14,
    "images": [
      {
        "phase": "prima",
        "alt": "L'attico prima dei lavori, con il vecchio camino annerito",
        "width": 1080,
        "height": 1440,
        "variants": [
          {
            "w": 480,
            "h": 640,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/01-480.webp"
          },
          {
            "w": 720,
            "h": 960,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/01-720.webp"
          },
          {
            "w": 1080,
            "h": 1440,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/01-1080.webp"
          }
        ]
      },
      {
        "phase": "prima",
        "alt": "Il vecchio camino da demolire",
        "width": 1080,
        "height": 1440,
        "variants": [
          {
            "w": 480,
            "h": 640,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/02-480.webp"
          },
          {
            "w": 720,
            "h": 960,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/02-720.webp"
          },
          {
            "w": 1080,
            "h": 1440,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/02-1080.webp"
          }
        ]
      },
      {
        "phase": "prima",
        "alt": "Gli ambienti interni prima della ristrutturazione",
        "width": 1080,
        "height": 1440,
        "variants": [
          {
            "w": 480,
            "h": 640,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/03-480.webp"
          },
          {
            "w": 720,
            "h": 960,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/03-720.webp"
          },
          {
            "w": 1080,
            "h": 1440,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/03-1080.webp"
          }
        ]
      },
      {
        "phase": "prima",
        "alt": "Il soggiorno prima dei lavori",
        "width": 1080,
        "height": 1440,
        "variants": [
          {
            "w": 480,
            "h": 640,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/04-480.webp"
          },
          {
            "w": 720,
            "h": 960,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/04-720.webp"
          },
          {
            "w": 1080,
            "h": 1440,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/04-1080.webp"
          }
        ]
      },
      {
        "phase": "durante",
        "alt": "Gabbia di armatura per la nuova trave in cemento armato",
        "width": 1080,
        "height": 1440,
        "variants": [
          {
            "w": 480,
            "h": 640,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/05-480.webp"
          },
          {
            "w": 720,
            "h": 960,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/05-720.webp"
          },
          {
            "w": 1080,
            "h": 1440,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/05-1080.webp"
          }
        ]
      },
      {
        "phase": "durante",
        "alt": "Ferri di armatura della trave prima del getto",
        "width": 1600,
        "height": 1200,
        "variants": [
          {
            "w": 480,
            "h": 360,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/06-480.webp"
          },
          {
            "w": 720,
            "h": 540,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/06-720.webp"
          },
          {
            "w": 1080,
            "h": 810,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/06-1080.webp"
          },
          {
            "w": 1600,
            "h": 1200,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/06-1600.webp"
          }
        ]
      },
      {
        "phase": "durante",
        "alt": "Puntellatura per la nuova apertura",
        "width": 1080,
        "height": 1440,
        "variants": [
          {
            "w": 480,
            "h": 640,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/07-480.webp"
          },
          {
            "w": 720,
            "h": 960,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/07-720.webp"
          },
          {
            "w": 1080,
            "h": 1440,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/07-1080.webp"
          }
        ]
      },
      {
        "phase": "durante",
        "alt": "Demolizione delle vecchie tramezze",
        "width": 1080,
        "height": 1440,
        "variants": [
          {
            "w": 480,
            "h": 640,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/08-480.webp"
          },
          {
            "w": 720,
            "h": 960,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/08-720.webp"
          },
          {
            "w": 1080,
            "h": 1440,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/08-1080.webp"
          }
        ]
      },
      {
        "phase": "durante",
        "alt": "Cantiere aperto durante le demolizioni",
        "width": 1080,
        "height": 1440,
        "variants": [
          {
            "w": 480,
            "h": 640,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/09-480.webp"
          },
          {
            "w": 720,
            "h": 960,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/09-720.webp"
          },
          {
            "w": 1080,
            "h": 1440,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/09-1080.webp"
          }
        ]
      },
      {
        "phase": "durante",
        "alt": "Nuova struttura in acciaio della veranda",
        "width": 1080,
        "height": 1440,
        "variants": [
          {
            "w": 480,
            "h": 640,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/10-480.webp"
          },
          {
            "w": 720,
            "h": 960,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/10-720.webp"
          },
          {
            "w": 1080,
            "h": 1440,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/10-1080.webp"
          }
        ]
      },
      {
        "phase": "durante",
        "alt": "La veranda con la nuova copertura in acciaio",
        "width": 1080,
        "height": 1440,
        "variants": [
          {
            "w": 480,
            "h": 640,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/11-480.webp"
          },
          {
            "w": 720,
            "h": 960,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/11-720.webp"
          },
          {
            "w": 1080,
            "h": 1440,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/11-1080.webp"
          }
        ]
      },
      {
        "phase": "durante",
        "alt": "Passaggio dei nuovi impianti",
        "width": 1600,
        "height": 1200,
        "variants": [
          {
            "w": 480,
            "h": 360,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/12-480.webp"
          },
          {
            "w": 720,
            "h": 540,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/12-720.webp"
          },
          {
            "w": 1080,
            "h": 810,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/12-1080.webp"
          },
          {
            "w": 1600,
            "h": 1200,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/12-1600.webp"
          }
        ]
      },
      {
        "phase": "durante",
        "alt": "La veranda chiusa con le nuove vetrate",
        "width": 1600,
        "height": 1200,
        "variants": [
          {
            "w": 480,
            "h": 360,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/13-480.webp"
          },
          {
            "w": 720,
            "h": 540,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/13-720.webp"
          },
          {
            "w": 1080,
            "h": 810,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/13-1080.webp"
          },
          {
            "w": 1600,
            "h": 1200,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/13-1600.webp"
          }
        ]
      },
      {
        "phase": "durante",
        "alt": "Contropareti e nicchie in cartongesso",
        "width": 1080,
        "height": 1440,
        "variants": [
          {
            "w": 480,
            "h": 640,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/14-480.webp"
          },
          {
            "w": 720,
            "h": 960,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/14-720.webp"
          },
          {
            "w": 1080,
            "h": 1440,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/14-1080.webp"
          }
        ]
      },
      {
        "phase": "dopo",
        "alt": "Il soggiorno finito con camino e librerie su misura",
        "width": 1080,
        "height": 1440,
        "variants": [
          {
            "w": 480,
            "h": 640,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/15-480.webp"
          },
          {
            "w": 720,
            "h": 960,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/15-720.webp"
          },
          {
            "w": 1080,
            "h": 1440,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/15-1080.webp"
          }
        ]
      },
      {
        "phase": "dopo",
        "alt": "Open space con cucina e zona pranzo",
        "width": 1080,
        "height": 1440,
        "variants": [
          {
            "w": 480,
            "h": 640,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/16-480.webp"
          },
          {
            "w": 720,
            "h": 960,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/16-720.webp"
          },
          {
            "w": 1080,
            "h": 1440,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/16-1080.webp"
          }
        ]
      },
      {
        "phase": "dopo",
        "alt": "Soggiorno con divano angolare e illuminazione a incasso",
        "width": 1080,
        "height": 1440,
        "variants": [
          {
            "w": 480,
            "h": 640,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/17-480.webp"
          },
          {
            "w": 720,
            "h": 960,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/17-720.webp"
          },
          {
            "w": 1080,
            "h": 1440,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/17-1080.webp"
          }
        ]
      },
      {
        "phase": "dopo",
        "alt": "Camino con librerie laterali in cartongesso",
        "width": 1080,
        "height": 1440,
        "variants": [
          {
            "w": 480,
            "h": 640,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/18-480.webp"
          },
          {
            "w": 720,
            "h": 960,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/18-720.webp"
          },
          {
            "w": 1080,
            "h": 1440,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/18-1080.webp"
          }
        ]
      },
      {
        "phase": "dopo",
        "alt": "Nicchie e mensole su misura",
        "width": 1080,
        "height": 1440,
        "variants": [
          {
            "w": 480,
            "h": 640,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/19-480.webp"
          },
          {
            "w": 720,
            "h": 960,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/19-720.webp"
          },
          {
            "w": 1080,
            "h": 1440,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/19-1080.webp"
          }
        ]
      },
      {
        "phase": "dopo",
        "alt": "La veranda trasformata in ambiente abitabile",
        "width": 1600,
        "height": 1200,
        "variants": [
          {
            "w": 480,
            "h": 360,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/20-480.webp"
          },
          {
            "w": 720,
            "h": 540,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/20-720.webp"
          },
          {
            "w": 1080,
            "h": 810,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/20-1080.webp"
          },
          {
            "w": 1600,
            "h": 1200,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/20-1600.webp"
          }
        ]
      },
      {
        "phase": "dopo",
        "alt": "Il vano scala con parapetto",
        "width": 1080,
        "height": 1440,
        "variants": [
          {
            "w": 480,
            "h": 640,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/21-480.webp"
          },
          {
            "w": 720,
            "h": 960,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/21-720.webp"
          },
          {
            "w": 1080,
            "h": 1440,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/21-1080.webp"
          }
        ]
      },
      {
        "phase": "dopo",
        "alt": "Bagno nuovo con doccia in cristallo",
        "width": 1080,
        "height": 1440,
        "variants": [
          {
            "w": 480,
            "h": 640,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/22-480.webp"
          },
          {
            "w": 720,
            "h": 960,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/22-720.webp"
          },
          {
            "w": 1080,
            "h": 1440,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/22-1080.webp"
          }
        ]
      },
      {
        "phase": "dopo",
        "alt": "Bagno con sanitari sospesi",
        "width": 1080,
        "height": 1440,
        "variants": [
          {
            "w": 480,
            "h": 640,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/23-480.webp"
          },
          {
            "w": 720,
            "h": 960,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/23-720.webp"
          },
          {
            "w": 1080,
            "h": 1440,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/23-1080.webp"
          }
        ]
      },
      {
        "phase": "dopo",
        "alt": "Secondo bagno con rivestimento effetto pietra",
        "width": 1080,
        "height": 1440,
        "variants": [
          {
            "w": 480,
            "h": 640,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/24-480.webp"
          },
          {
            "w": 720,
            "h": 960,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/24-720.webp"
          },
          {
            "w": 1080,
            "h": 1440,
            "url": "/foto-lavori/attico-con-veranda-sesto-fiorentino/24-1080.webp"
          }
        ]
      }
    ]
  },
  {
    "slug": "apertura-muro-portante-sesto-fiorentino",
    "title": "Apertura di un muro portante e ristrutturazione dell'appartamento",
    "service": "Ristrutturazione",
    "location": "Sesto Fiorentino",
    "year": "2023",
    "featured": 1,
    "summary": "Una nuova apertura in un muro portante per unire due ambienti, realizzata in sicurezza con cerchiatura in acciaio, e la ristrutturazione dell'appartamento con parquet in legno e controsoffitti con luce indiretta.",
    "challenge": "I proprietari volevano unire due stanze separate da un muro portante, senza compromettere la sicurezza dell'edificio, e rinnovare l'appartamento con finiture più calde e moderne.",
    "solution": "Abbiamo realizzato la nuova apertura con una cerchiatura in acciaio e consolidato la muratura intorno con rete e malta strutturale. Poi abbiamo posato il pavimento in legno e realizzato controsoffitti in cartongesso con gole per l'illuminazione LED nel soggiorno, nel corridoio e in camera.",
    "result": "Il soggiorno ora è un unico ambiente aperto e luminoso. Il parquet e la luce indiretta dei controsoffitti danno continuità a tutta la casa, dall'ingresso alla zona notte.",
    "seo_title": "Apertura muro portante a Sesto Fiorentino",
    "seo_description": "Apertura di un muro portante con cerchiatura in acciaio e ristrutturazione dell'appartamento a Sesto Fiorentino: parquet e controsoffitti con luce LED.",
    "sort": 2,
    "cover": 5,
    "images": [
      {
        "phase": "durante",
        "alt": "Cerchiatura in acciaio per la nuova apertura nel muro portante",
        "width": 1600,
        "height": 1200,
        "variants": [
          {
            "w": 480,
            "h": 360,
            "url": "/foto-lavori/apertura-muro-portante-sesto-fiorentino/01-480.webp"
          },
          {
            "w": 720,
            "h": 540,
            "url": "/foto-lavori/apertura-muro-portante-sesto-fiorentino/01-720.webp"
          },
          {
            "w": 1080,
            "h": 810,
            "url": "/foto-lavori/apertura-muro-portante-sesto-fiorentino/01-1080.webp"
          },
          {
            "w": 1600,
            "h": 1200,
            "url": "/foto-lavori/apertura-muro-portante-sesto-fiorentino/01-1600.webp"
          }
        ]
      },
      {
        "phase": "durante",
        "alt": "La nuova apertura tra i due ambienti",
        "width": 1080,
        "height": 1440,
        "variants": [
          {
            "w": 480,
            "h": 640,
            "url": "/foto-lavori/apertura-muro-portante-sesto-fiorentino/02-480.webp"
          },
          {
            "w": 720,
            "h": 960,
            "url": "/foto-lavori/apertura-muro-portante-sesto-fiorentino/02-720.webp"
          },
          {
            "w": 1080,
            "h": 1440,
            "url": "/foto-lavori/apertura-muro-portante-sesto-fiorentino/02-1080.webp"
          }
        ]
      },
      {
        "phase": "durante",
        "alt": "Rinforzo della muratura intorno all'apertura",
        "width": 1600,
        "height": 1200,
        "variants": [
          {
            "w": 480,
            "h": 360,
            "url": "/foto-lavori/apertura-muro-portante-sesto-fiorentino/03-480.webp"
          },
          {
            "w": 720,
            "h": 540,
            "url": "/foto-lavori/apertura-muro-portante-sesto-fiorentino/03-720.webp"
          },
          {
            "w": 1080,
            "h": 810,
            "url": "/foto-lavori/apertura-muro-portante-sesto-fiorentino/03-1080.webp"
          },
          {
            "w": 1600,
            "h": 1200,
            "url": "/foto-lavori/apertura-muro-portante-sesto-fiorentino/03-1600.webp"
          }
        ]
      },
      {
        "phase": "durante",
        "alt": "L'apertura completata, prima delle finiture",
        "width": 1080,
        "height": 1440,
        "variants": [
          {
            "w": 480,
            "h": 640,
            "url": "/foto-lavori/apertura-muro-portante-sesto-fiorentino/04-480.webp"
          },
          {
            "w": 720,
            "h": 960,
            "url": "/foto-lavori/apertura-muro-portante-sesto-fiorentino/04-720.webp"
          },
          {
            "w": 1080,
            "h": 1440,
            "url": "/foto-lavori/apertura-muro-portante-sesto-fiorentino/04-1080.webp"
          }
        ]
      },
      {
        "phase": "durante",
        "alt": "Muratura consolidata con rete",
        "width": 1080,
        "height": 1440,
        "variants": [
          {
            "w": 480,
            "h": 640,
            "url": "/foto-lavori/apertura-muro-portante-sesto-fiorentino/05-480.webp"
          },
          {
            "w": 720,
            "h": 960,
            "url": "/foto-lavori/apertura-muro-portante-sesto-fiorentino/05-720.webp"
          },
          {
            "w": 1080,
            "h": 1440,
            "url": "/foto-lavori/apertura-muro-portante-sesto-fiorentino/05-1080.webp"
          }
        ]
      },
      {
        "phase": "dopo",
        "alt": "Il soggiorno finito con parquet e luce indiretta",
        "width": 1600,
        "height": 1200,
        "variants": [
          {
            "w": 480,
            "h": 360,
            "url": "/foto-lavori/apertura-muro-portante-sesto-fiorentino/06-480.webp"
          },
          {
            "w": 720,
            "h": 540,
            "url": "/foto-lavori/apertura-muro-portante-sesto-fiorentino/06-720.webp"
          },
          {
            "w": 1080,
            "h": 810,
            "url": "/foto-lavori/apertura-muro-portante-sesto-fiorentino/06-1080.webp"
          },
          {
            "w": 1600,
            "h": 1200,
            "url": "/foto-lavori/apertura-muro-portante-sesto-fiorentino/06-1600.webp"
          }
        ]
      },
      {
        "phase": "dopo",
        "alt": "Corridoio con controsoffitto e gola LED",
        "width": 1080,
        "height": 1440,
        "variants": [
          {
            "w": 480,
            "h": 640,
            "url": "/foto-lavori/apertura-muro-portante-sesto-fiorentino/07-480.webp"
          },
          {
            "w": 720,
            "h": 960,
            "url": "/foto-lavori/apertura-muro-portante-sesto-fiorentino/07-720.webp"
          },
          {
            "w": 1080,
            "h": 1440,
            "url": "/foto-lavori/apertura-muro-portante-sesto-fiorentino/07-1080.webp"
          }
        ]
      },
      {
        "phase": "dopo",
        "alt": "Il corridoio verso la zona notte",
        "width": 1080,
        "height": 1440,
        "variants": [
          {
            "w": 480,
            "h": 640,
            "url": "/foto-lavori/apertura-muro-portante-sesto-fiorentino/08-480.webp"
          },
          {
            "w": 720,
            "h": 960,
            "url": "/foto-lavori/apertura-muro-portante-sesto-fiorentino/08-720.webp"
          },
          {
            "w": 1080,
            "h": 1440,
            "url": "/foto-lavori/apertura-muro-portante-sesto-fiorentino/08-1080.webp"
          }
        ]
      },
      {
        "phase": "dopo",
        "alt": "Ingresso con pavimento in legno",
        "width": 1080,
        "height": 1440,
        "variants": [
          {
            "w": 480,
            "h": 640,
            "url": "/foto-lavori/apertura-muro-portante-sesto-fiorentino/09-480.webp"
          },
          {
            "w": 720,
            "h": 960,
            "url": "/foto-lavori/apertura-muro-portante-sesto-fiorentino/09-720.webp"
          },
          {
            "w": 1080,
            "h": 1440,
            "url": "/foto-lavori/apertura-muro-portante-sesto-fiorentino/09-1080.webp"
          }
        ]
      },
      {
        "phase": "dopo",
        "alt": "Camera da letto con illuminazione perimetrale",
        "width": 1080,
        "height": 1440,
        "variants": [
          {
            "w": 480,
            "h": 640,
            "url": "/foto-lavori/apertura-muro-portante-sesto-fiorentino/10-480.webp"
          },
          {
            "w": 720,
            "h": 960,
            "url": "/foto-lavori/apertura-muro-portante-sesto-fiorentino/10-720.webp"
          },
          {
            "w": 1080,
            "h": 1440,
            "url": "/foto-lavori/apertura-muro-portante-sesto-fiorentino/10-1080.webp"
          }
        ]
      }
    ]
  },
  {
    "slug": "impianti-e-cartongesso-firenze",
    "title": "Impianti, scala e controsoffitti in cartongesso in un edificio storico",
    "service": "Cartongesso",
    "location": "Firenze",
    "year": "2025",
    "featured": 0,
    "summary": "Rifacimento degli impianti e degli scarichi, nuova scala in cemento armato, pareti e controsoffitti in cartongesso in un edificio storico di Firenze. Le foto mostrano le fasi di cantiere.",
    "challenge": "In un edificio storico bisognava rifare impianti e scarichi, ricostruire la scala e ridisegnare gli spazi interni, lavorando con cura negli ambienti esistenti.",
    "solution": "Abbiamo realizzato le nuove pareti in cartongesso con gli impianti al loro interno, predisposto gli attacchi dei bagni e i telai per i sanitari sospesi, rifatto scarichi e pozzetti al piano terra con il nuovo massetto e ricostruito la scala in cemento armato. A soffitto abbiamo fatto passare impianti e scarichi e montato l'orditura del controsoffitto.",
    "result": "Impianti e scarichi nuovi, nascosti nelle pareti e nel controsoffitto, e una scala solida e sicura: ambienti pronti per le finiture.",
    "seo_title": "Impianti e cartongesso in un edificio storico a Firenze",
    "seo_description": "Bota s.r.l. a Firenze: nuovi impianti e scarichi, scala in cemento armato, pareti e controsoffitti in cartongesso in un edificio storico.",
    "sort": 3,
    "cover": 12,
    "images": [
      {
        "phase": "durante",
        "alt": "Pareti in cartongesso con i nuovi impianti",
        "width": 1080,
        "height": 1440,
        "variants": [
          {
            "w": 480,
            "h": 640,
            "url": "/foto-lavori/impianti-e-cartongesso-firenze/01-480.webp"
          },
          {
            "w": 720,
            "h": 960,
            "url": "/foto-lavori/impianti-e-cartongesso-firenze/01-720.webp"
          },
          {
            "w": 1080,
            "h": 1440,
            "url": "/foto-lavori/impianti-e-cartongesso-firenze/01-1080.webp"
          }
        ]
      },
      {
        "phase": "durante",
        "alt": "Orditure metalliche e tubazioni prima della chiusura",
        "width": 1080,
        "height": 1440,
        "variants": [
          {
            "w": 480,
            "h": 640,
            "url": "/foto-lavori/impianti-e-cartongesso-firenze/02-480.webp"
          },
          {
            "w": 720,
            "h": 960,
            "url": "/foto-lavori/impianti-e-cartongesso-firenze/02-720.webp"
          },
          {
            "w": 1080,
            "h": 1440,
            "url": "/foto-lavori/impianti-e-cartongesso-firenze/02-1080.webp"
          }
        ]
      },
      {
        "phase": "durante",
        "alt": "Predisposizione degli attacchi del bagno",
        "width": 1080,
        "height": 1440,
        "variants": [
          {
            "w": 480,
            "h": 640,
            "url": "/foto-lavori/impianti-e-cartongesso-firenze/03-480.webp"
          },
          {
            "w": 720,
            "h": 960,
            "url": "/foto-lavori/impianti-e-cartongesso-firenze/03-720.webp"
          },
          {
            "w": 1080,
            "h": 1440,
            "url": "/foto-lavori/impianti-e-cartongesso-firenze/03-1080.webp"
          }
        ]
      },
      {
        "phase": "durante",
        "alt": "Armatura per il rifacimento della scala",
        "width": 1080,
        "height": 1440,
        "variants": [
          {
            "w": 480,
            "h": 640,
            "url": "/foto-lavori/impianti-e-cartongesso-firenze/04-480.webp"
          },
          {
            "w": 720,
            "h": 960,
            "url": "/foto-lavori/impianti-e-cartongesso-firenze/04-720.webp"
          },
          {
            "w": 1080,
            "h": 1440,
            "url": "/foto-lavori/impianti-e-cartongesso-firenze/04-1080.webp"
          }
        ]
      },
      {
        "phase": "durante",
        "alt": "Rete elettrosaldata prima del getto",
        "width": 1080,
        "height": 1440,
        "variants": [
          {
            "w": 480,
            "h": 640,
            "url": "/foto-lavori/impianti-e-cartongesso-firenze/05-480.webp"
          },
          {
            "w": 720,
            "h": 960,
            "url": "/foto-lavori/impianti-e-cartongesso-firenze/05-720.webp"
          },
          {
            "w": 1080,
            "h": 1440,
            "url": "/foto-lavori/impianti-e-cartongesso-firenze/05-1080.webp"
          }
        ]
      },
      {
        "phase": "durante",
        "alt": "Nuovi scarichi e pozzetto al piano terra",
        "width": 1080,
        "height": 1440,
        "variants": [
          {
            "w": 480,
            "h": 640,
            "url": "/foto-lavori/impianti-e-cartongesso-firenze/06-480.webp"
          },
          {
            "w": 720,
            "h": 960,
            "url": "/foto-lavori/impianti-e-cartongesso-firenze/06-720.webp"
          },
          {
            "w": 1080,
            "h": 1440,
            "url": "/foto-lavori/impianti-e-cartongesso-firenze/06-1080.webp"
          }
        ]
      },
      {
        "phase": "durante",
        "alt": "Lavori sugli scarichi prima del massetto",
        "width": 1080,
        "height": 1440,
        "variants": [
          {
            "w": 480,
            "h": 640,
            "url": "/foto-lavori/impianti-e-cartongesso-firenze/07-480.webp"
          },
          {
            "w": 720,
            "h": 960,
            "url": "/foto-lavori/impianti-e-cartongesso-firenze/07-720.webp"
          },
          {
            "w": 1080,
            "h": 1440,
            "url": "/foto-lavori/impianti-e-cartongesso-firenze/07-1080.webp"
          }
        ]
      },
      {
        "phase": "durante",
        "alt": "Massetto e scarichi predisposti",
        "width": 1600,
        "height": 1200,
        "variants": [
          {
            "w": 480,
            "h": 360,
            "url": "/foto-lavori/impianti-e-cartongesso-firenze/08-480.webp"
          },
          {
            "w": 720,
            "h": 540,
            "url": "/foto-lavori/impianti-e-cartongesso-firenze/08-720.webp"
          },
          {
            "w": 1080,
            "h": 810,
            "url": "/foto-lavori/impianti-e-cartongesso-firenze/08-1080.webp"
          },
          {
            "w": 1600,
            "h": 1200,
            "url": "/foto-lavori/impianti-e-cartongesso-firenze/08-1600.webp"
          }
        ]
      },
      {
        "phase": "durante",
        "alt": "Telaio per i sanitari sospesi",
        "width": 1080,
        "height": 1440,
        "variants": [
          {
            "w": 480,
            "h": 640,
            "url": "/foto-lavori/impianti-e-cartongesso-firenze/09-480.webp"
          },
          {
            "w": 720,
            "h": 960,
            "url": "/foto-lavori/impianti-e-cartongesso-firenze/09-720.webp"
          },
          {
            "w": 1080,
            "h": 1440,
            "url": "/foto-lavori/impianti-e-cartongesso-firenze/09-1080.webp"
          }
        ]
      },
      {
        "phase": "durante",
        "alt": "Orditura del controsoffitto in cartongesso",
        "width": 1080,
        "height": 1440,
        "variants": [
          {
            "w": 480,
            "h": 640,
            "url": "/foto-lavori/impianti-e-cartongesso-firenze/10-480.webp"
          },
          {
            "w": 720,
            "h": 960,
            "url": "/foto-lavori/impianti-e-cartongesso-firenze/10-720.webp"
          },
          {
            "w": 1080,
            "h": 1440,
            "url": "/foto-lavori/impianti-e-cartongesso-firenze/10-1080.webp"
          }
        ]
      },
      {
        "phase": "durante",
        "alt": "Impianti a soffitto prima della chiusura",
        "width": 1080,
        "height": 1440,
        "variants": [
          {
            "w": 480,
            "h": 640,
            "url": "/foto-lavori/impianti-e-cartongesso-firenze/11-480.webp"
          },
          {
            "w": 720,
            "h": 960,
            "url": "/foto-lavori/impianti-e-cartongesso-firenze/11-720.webp"
          },
          {
            "w": 1080,
            "h": 1440,
            "url": "/foto-lavori/impianti-e-cartongesso-firenze/11-1080.webp"
          }
        ]
      },
      {
        "phase": "durante",
        "alt": "Passaggio di impianti e scarichi a soffitto",
        "width": 1080,
        "height": 1440,
        "variants": [
          {
            "w": 480,
            "h": 640,
            "url": "/foto-lavori/impianti-e-cartongesso-firenze/12-480.webp"
          },
          {
            "w": 720,
            "h": 960,
            "url": "/foto-lavori/impianti-e-cartongesso-firenze/12-720.webp"
          },
          {
            "w": 1080,
            "h": 1440,
            "url": "/foto-lavori/impianti-e-cartongesso-firenze/12-1080.webp"
          }
        ]
      },
      {
        "phase": "durante",
        "alt": "Struttura del controsoffitto completata",
        "width": 1080,
        "height": 1440,
        "variants": [
          {
            "w": 480,
            "h": 640,
            "url": "/foto-lavori/impianti-e-cartongesso-firenze/13-480.webp"
          },
          {
            "w": 720,
            "h": 960,
            "url": "/foto-lavori/impianti-e-cartongesso-firenze/13-720.webp"
          },
          {
            "w": 1080,
            "h": 1440,
            "url": "/foto-lavori/impianti-e-cartongesso-firenze/13-1080.webp"
          }
        ]
      },
      {
        "phase": "durante",
        "alt": "Controsoffitto e pareti in cartongesso",
        "width": 1080,
        "height": 1440,
        "variants": [
          {
            "w": 480,
            "h": 640,
            "url": "/foto-lavori/impianti-e-cartongesso-firenze/14-480.webp"
          },
          {
            "w": 720,
            "h": 960,
            "url": "/foto-lavori/impianti-e-cartongesso-firenze/14-720.webp"
          },
          {
            "w": 1080,
            "h": 1440,
            "url": "/foto-lavori/impianti-e-cartongesso-firenze/14-1080.webp"
          }
        ]
      }
    ]
  }
];
