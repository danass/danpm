import StoryPage from '@/app/components/edito/StoryPage'
import { Terminal } from '@/app/components/edito/Maquettes'
import { Shot } from '@/app/components/edito/Story'
import { langMeta } from '@/lib/i18n'

export const metadata = {
  title: 'StagingWizard · Daniel Assayag',
  description:
    "Genèse et mécanique de StagingWizard, l'outil interne que j'ai codé pour créer un compte de test HomeExchange complet en 15 secondes au lieu de 5 minutes.",
  ...langMeta('fr', '/travail/staging-wizard'),
}

export default function StagingWizard() {
  return (
    <StoryPage
      lang="fr"
      slug="staging-wizard"
      tag={<>Outils internes</>}
      title={<>Créer un compte de test HomeExchange complet en 15 secondes</>}
      stat={{ value: <>5 min → 15 s</>, label: <>pour un compte de test complet</> }}
    >
      <p>
        Pour tester un ticket, il me faut le bon compte : neuf, avec une maison en ligne, abonné, ou une paire prête à échanger. Le construire à la main prenait cinq minutes, plusieurs fois par jour. J&rsquo;ai codé StagingWizard pour supprimer ce geste.
      </p>

      <Shot src="/travail/staging-wizard-identity.png" alt="Interface de StagingWizard : liste des modules, étapes planifiées et formulaire du module Identité" width={1400} height={875}>
        Les modules à cocher, les étapes prévues et le formulaire du module Identité.
      </Shot>

      <p>
        On coche les modules utiles, l&rsquo;outil enchaîne une vingtaine d&rsquo;étapes. Celles qui écrivent sur le même compte se suivent, les autres tournent en parallèle. Un développeur de l&rsquo;équipe a branché l&rsquo;infrastructure.
      </p>

      <Terminal lang="fr" />
    </StoryPage>
  )
}
