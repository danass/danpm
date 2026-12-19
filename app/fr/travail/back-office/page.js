import StoryPage from '@/app/components/edito/StoryPage'
import { Avant, FicheAnnonce, FicheMembre, Fonctions, Piliers, Satisfaction, Trajets } from '@/app/components/edito/Maquettes'
import { langMeta } from '@/lib/i18n'

export const metadata = {
  title: 'Back-office · Daniel Assayag',
  description:
    "36 fonctions livrées en un an dans le back-office HomeExchange, et une roadmap vers l'automatisation.",
  ...langMeta('fr', '/travail/back-office'),
}

export default function BackOffice() {
  return (
    <StoryPage
      lang="fr"
      slug="back-office"
      tag={<>Back-office</>}
      title={<>Donner aux agents les fonctions qui leur manquaient</>}
      stat={{ value: <>36</>, label: <>fonctions livrées en 2026, depuis que j&rsquo;ai repris l&rsquo;outil</> }}
    >
      <p>
        En janvier 2026, j&rsquo;ai repris le back-office avec deux développeurs. Les agents pouvaient travailler, mais beaucoup de gestes leur restaient impossibles.
      </p>

      <Fonctions lang="fr" />

      <FicheAnnonce lang="fr" />

      <p>
        Quand une fonction manquait, un développeur corrigeait à la main dans la base : environ 200 demandes en 2025. Depuis mars, il en reste 0 à 3 par mois.
      </p>

      <Avant lang="fr" />

      <FicheMembre lang="fr" />

      <p>
        La note des agents suit : 7,4 à la sortie de la migration, 8,5 en octobre.
      </p>

      <Satisfaction lang="fr" />

      <p>
        Ces fonctions sont le premier degré. Une fois que l&rsquo;agent peut faire un geste lui-même, je cherche à le lui faire faire en masse, puis à l&rsquo;en décharger.
      </p>

      <Piliers lang="fr" />

      <Trajets lang="fr" />
    </StoryPage>
  )
}
