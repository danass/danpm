// Les polices des variantes « font ». Servies par Next (font-src 'self' dans
// la CSP, pas d'appel à Google au chargement). v0 reste la police système.
// Literata est bannie de tous les projets : ne pas la réintroduire.
import { Atkinson_Hyperlegible_Next, Schibsted_Grotesk } from 'next/font/google'

// La police du site (déc. 2026). Dessinée pour qu'aucune lettre ne passe pour
// une autre (I l 1, O 0) : les faux comptes jouaient exactement là-dessus.
export const atkinson = Atkinson_Hyperlegible_Next({
  subsets: ['latin'], weight: 'variable', variable: '--font-texte', display: 'swap', adjustFontFallback: false,
})

export const grotesk = Schibsted_Grotesk({
  subsets: ['latin'], weight: ['400', '500', '700'], variable: '--font-grotesk', display: 'swap',
})
