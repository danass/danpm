import StoryPage from '@/app/components/edito/StoryPage'
import { MessageHote, ParcoursAgent, TriHotes } from '@/app/components/edito/Maquettes'
import { langMeta } from '@/lib/i18n'

export const metadata = {
  title: 'Annulations · Daniel Assayag',
  description:
    "Automatiser la recherche de remplacement après une annulation d'hôte chez HomeExchange.",
  ...langMeta('fr', '/travail/annulations'),
}

export default function Annulations() {
  return (
    <StoryPage
      lang="fr"
      slug="annulations"
      tag={<>Annulations</>}
      title={<>Automatiser la recherche de remplacement après une annulation</>}
      stat={{ value: <>34 min</>, label: <>d&rsquo;agent par cas en moyenne, mesurées dans les outils</> }}
    >
      <p>
        Quand un hôte annule un séjour, un agent aide le membre à retrouver un logement. Il se connecte à son compte, refait la recherche et écrit aux hôtes un par un, à sa place.
      </p>

      <ParcoursAgent lang="fr" />

      <p>
        Le goulot est le nombre d&rsquo;hôtes contactés et la vitesse du premier contact. J&rsquo;ai conçu avec notre designer une recherche branchée sur le moteur du site, dont l&rsquo;agent règle l&rsquo;ordre.
      </p>

      <TriHotes lang="fr" />

      <p>
        Le message change aussi d&rsquo;auteur. Plus personne n&rsquo;a besoin d&rsquo;entrer dans le compte d&rsquo;un membre pour parler à un hôte.
      </p>

      <MessageHote lang="fr" />
    </StoryPage>
  )
}
