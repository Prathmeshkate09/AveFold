export interface PhotoData {
  id: string
  alt: string
  credit: string
  source: string
  width: number
  height: number
  position?: string
}

// Each image is downloaded from the credited Pexels page and served locally.
export const photos = {
  home: {
    id: 'home', alt: 'Sunset illuminating a rugged, snow-dusted mountain range beneath a dark sky',
    credit: 'Francesco Ungaro', source: 'https://www.pexels.com/photo/dramatic-mountain-landscape-at-dusk-29991349/',
    width: 2400, height: 1600, position: 'center 48%',
  },
  changeops: {
    id: 'changeops', alt: 'Snow-covered Alpine peaks above a forested slope at sunrise',
    credit: 'Cătălin Todosia', source: 'https://www.pexels.com/photo/snow-covered-mountain-peaks-at-sunrise-29306748/',
    width: 2400, height: 1350, position: 'center 52%',
  },
  scamshield: {
    id: 'scamshield', alt: 'Layers of mountain ridges and dark pine trees above a valley of mist',
    credit: 'Bianca Vitan', source: 'https://www.pexels.com/photo/serene-snowy-mountain-landscape-with-pines-36043291/',
    width: 2400, height: 1600, position: 'center 58%',
  },
  catalogbridge: {
    id: 'catalogbridge', alt: 'A clear river winding between green alpine forests and rocky peaks',
    credit: 'Oskar Gross', source: 'https://www.pexels.com/photo/scenic-alpine-landscape-with-flowing-river-38014046/',
    width: 2400, height: 1600, position: 'center 56%',
  },
  projects: {
    id: 'projects', alt: 'Warm evening light on rugged mountain cliffs',
    credit: 'Sergio Zhukov', source: 'https://www.pexels.com/photo/scenic-sunset-over-snowy-mountain-peaks-28515565/',
    width: 2400, height: 1601, position: 'center 52%',
  },
  about: {
    id: 'about', alt: 'A snow-capped mountain summit above a dark valley',
    credit: 'Christian Clado', source: 'https://www.pexels.com/photo/snowcapped-peaks-at-sunset-11588722/',
    width: 2400, height: 3000, position: 'center 49%',
  },
  contact: {
    id: 'contact', alt: 'A calm lake beneath snow-covered mountains and an amber sunrise',
    credit: 'Александр Максин', source: 'https://www.pexels.com/photo/scenic-view-of-snow-covered-mountains-during-sunset-9048280/',
    width: 2400, height: 1590, position: 'center 46%',
  },
} satisfies Record<string, PhotoData>
