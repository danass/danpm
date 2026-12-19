import StoryPage from '@/app/components/edito/StoryPage'
import { Figure, Barres } from '@/app/components/edito/Charts'
import { AlerteScam, AlertesManuelles, FriseAttaque, NomPiege } from '@/app/components/edito/Maquettes'
import { langMeta } from '@/lib/i18n'

export const metadata = {
  title: 'Anti-fraude · Daniel Assayag',
  description:
    "Reconnaître et fermer près de 15 000 faux comptes chez HomeExchange, puis empêcher la vague suivante.",
  ...langMeta('fr', '/travail/anti-fraude'),
}

// Registre KPI : SCAM-08 à SCAM-10 (heures,
// recalées le 11/12/2026 : 760 h en mai, 17 h un mois normal, rien avant la
// mise en production du 27 avril).
const HEURES = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."]
  .map((label, i) => ({ label, value: i < 3 ? 0 : i === 4 ? 760 : 17, mark: i === 4, note: i === 4 ? '760 h' : '' }))

export default function AntiFraude() {
  return (
    <StoryPage
      lang="fr"
      slug="anti-fraude"
      tag={<>Anti-fraude</>}
      title={<>Reconnaître près de 15&nbsp;000 faux comptes parmi les vrais</>}
      stat={{ value: <>1&nbsp;900 → 55</>, label: <>alertes écrites à la main chaque mois, avant et après l&rsquo;automatisation</> }}
    >
      <p>
        Des fraudeurs contactent nos membres pour les faire payer hors de la plateforme. Les agents prévenaient chaque victime possible à la main, depuis le compte du fraudeur. J&rsquo;ai spécifié l&rsquo;automatisation de la chaîne : quand un agent marque un compte comme frauduleux, le système alerte tous les membres en contact, bloque le compte, retire ses annonces et coupe ses sessions.
      </p>

      <AlerteScam lang="fr" />

      <p>
        Elle est passée en production fin avril 2026. Une semaine plus tard, une attaque coordonnée créait près de 15&nbsp;000 faux comptes, dont beaucoup se présentaient comme le service de vérification de HomeExchange.
      </p>

      <NomPiege lang="fr" />

      <p>
        Ma première requête SQL a remonté plusieurs dizaines de milliers de comptes, presque tous légitimes : des noms russes, arabes ou grecs, des couples, des apostrophes d&rsquo;iPhone. Bloquer sur cette base aurait exclu de vrais membres. J&rsquo;ai relu les cas et gardé ce qu&rsquo;un vrai nom ne contient presque jamais : deux alphabets dans le même champ, ou un caractère invisible.
      </p>
      <p>
        Rien n&rsquo;était prévu pour traiter autant de comptes d&rsquo;un coup. J&rsquo;ai écrit un script qui passait la liste à l&rsquo;automatisation : chaque compte était fermé et chaque membre contacté était prévenu, soit environ 45&nbsp;000 messages dans le mois.
      </p>
      <p>
        Restait à empêcher la vague suivante. J&rsquo;ai mené la discovery, proposé de refuser ces noms dès l&rsquo;inscription, et relancé jusqu&rsquo;à ce que ce soit développé. Plus de 11&nbsp;000 comptes à nom piégé avaient été créés en mai. Il n&rsquo;y en a eu aucun depuis juin.
      </p>

      <FriseAttaque lang="fr" />

      <AlertesManuelles lang="fr" />

      <Figure caption="Heures d’agent évitées par l’automatisation en 2026 : 760 pendant l’attaque, 17 un mois normal." status="modélisé à partir des volumes mesurés">
        <Barres ariaLabel="Heures d'agent évitées par mois en 2026 : 760 en mai, environ 17 les mois suivants" bars={HEURES} unit=" h" />
      </Figure>

      <p>
        Je prépare maintenant la détection : les cas certains bloqués sans agent, les cas douteux envoyés en revue humaine, et un membre bloqué à tort rétabli.
      </p>
    </StoryPage>
  )
}
