// Les deux figures propres au parcours et à la fraude.

// Un nom piégé, lettre par lettre. `piege` : l'étiquette de la lettre fautive.
export function Lettres({ letters, caption, ariaLabel }) {
  return (
    <figure className="chart">
      <ul className="lettres" aria-label={ariaLabel}>
        {letters.map((l, i) => (
          <li key={i} className={l.piege ? 'piege' : undefined}>
            <b>{l.c}</b>
            {l.piege ? <small>{l.piege}</small> : null}
          </li>
        ))}
      </ul>
      <figcaption>{caption}</figcaption>
    </figure>
  )
}

// La connexion d'un modem 33.6K, fréquence (0 à 4 kHz) en fonction du temps.
// Fréquences des normes, durées ramenées à cinq colonnes égales :
//  1. numérotation DTMF, deux tons par chiffre ;
//  2. réponse ANSam (V.8) : 2 100 Hz, phase inversée toutes les 450 ms ;
//  3. accord (V.8) en modulation V.21 : 980/1 180 Hz puis 1 650/1 850 Hz ;
//  4. sondage de la ligne (V.34) : multiples de 150 Hz jusqu'à 3 750, sans
//     900, 1 200, 1 800 ni 2 400 ;
//  5. données brouillées : toute la bande, environ 244 à 3 674 Hz.
const y = (hz) => (164 - hz * 0.04).toFixed(1)
const trait = (x, w, hz) => `M${x.toFixed(1)} ${y(hz)}h${w}`
const DTMF = [[697, 1336], [941, 1336], [852, 1209], [697, 1477], [770, 1336], [941, 1336], [852, 1477]]
const FINS = [
  ...DTMF.flatMap(([a, b], i) => [trait(4 + i * 19, 11, a), trait(4 + i * 19, 11, b)]),
  ...[0, 1, 2, 3, 4].map((i) => trait(150 + i * 26, 22, 2100)),
  ...[0, 1, 0, 0, 1, 0, 1, 1, 0, 1].map((b, i) => trait(294 + i * 6, 5, b ? 980 : 1180)),
  ...[1, 0, 0, 1, 0, 1, 1, 0, 1, 0].map((b, i) => trait(362 + i * 6, 5, b ? 1650 : 1850)),
  ...Array.from({ length: 25 }, (_, i) => (i + 1) * 150).filter((f) => ![900, 1200, 1800, 2400].includes(f)).map((f) => trait(440, 124, f)),
].join('')
// Un générateur congruentiel : même dessin côté serveur et côté navigateur.
const BRUIT = (() => {
  let g = 7
  const r = () => (g = (g * 16807) % 2147483647) / 2147483647
  return Array.from({ length: 620 }, () => trait(580 + r() * 136, 3, 244 + r() * 3430)).join('')
})()

export function Modem({ lang = 'fr' }) {
  const fr = lang === 'fr'
  const etapes = fr ? ['Numéro', 'Réponse', 'Accord', 'Sondage', 'Données'] : ['Dialling', 'Answer', 'Handshake', 'Probing', 'Data']
  return (
    <figure className="modem">
      <code>$ ifup ppp0</code>
      <svg viewBox="0 0 720 164" aria-hidden="true"><path d={FINS} /><path className="bruit" d={BRUIT} /></svg>
      <div className="modem-etapes" aria-hidden="true">{etapes.map((e) => <span key={e}>{e}</span>)}</div>
      <figcaption>{fr
        ? 'Ce qu’on entendait : les fréquences d’une connexion 33.6K, du numéro composé au souffle des données.'
        : 'What you heard: the frequencies of a 33.6K connection, from the dialled number to the hiss of data.'}</figcaption>
    </figure>
  )
}
