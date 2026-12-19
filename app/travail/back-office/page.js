import StoryPage from '@/app/components/edito/StoryPage'
import { Avant, FicheAnnonce, FicheMembre, Fonctions, Piliers, Satisfaction, Trajets } from '@/app/components/edito/Maquettes'
import { langMeta } from '@/lib/i18n'

export const metadata = {
  title: 'Back-office · Daniel Assayag',
  description:
    "36 features shipped in a year in the HomeExchange back-office, and a roadmap towards automation.",
  ...langMeta('en', '/travail/back-office'),
}

export default function BackOffice() {
  return (
    <StoryPage
      lang="en"
      slug="back-office"
      tag={<>Back-office</>}
      title={<>Giving agents the features they were missing</>}
      stat={{ value: <>36</>, label: <>features shipped in 2026, since I took over the tool</> }}
    >
      <p>
        In January 2026, I took over the back-office with two developers. Agents could work, but many tasks were still out of their reach.
      </p>

      <Fonctions lang="en" />

      <FicheAnnonce lang="en" />

      <p>
        When a feature was missing, a developer fixed things by hand in the database: about 200 requests in 2025. Since March, 0 to 3 a month remain.
      </p>

      <Avant lang="en" />

      <FicheMembre lang="en" />

      <p>
        The agents&rsquo; score followed: 7.4 right after the migration, 8.5 in October.
      </p>

      <Satisfaction lang="en" />

      <p>
        These features are the first level. Once agents can do a task themselves, I look for a way to do it in bulk, then to take it off their hands.
      </p>

      <Piliers lang="en" />

      <Trajets lang="en" />
    </StoryPage>
  )
}
