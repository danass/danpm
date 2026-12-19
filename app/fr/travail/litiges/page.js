import StoryPage from '@/app/components/edito/StoryPage'
import { AnnulerEchange } from '@/app/components/edito/Maquettes'
import { langMeta } from '@/lib/i18n'

export const metadata = {
  title: 'Litiges · Daniel Assayag',
  description:
    "Le Resolution Center HomeExchange : le dossier de litige s'ouvre dès que l'hôte annule.",
  ...langMeta('fr', '/travail/litiges'),
}

export default function Litiges() {
  return (
    <StoryPage
      lang="fr"
      slug="litiges"
      tag={<>Litiges</>}
      title={<>Ouvrir le dossier de litige dès que l&rsquo;hôte annule</>}
      stat={{ value: <>86 %</>, label: <>de satisfaction membre sur les litiges en juin</> }}
    >
      <p>
        Le Resolution Center gère les litiges et les garanties de dépôt entre membres. J&rsquo;ai repris le domaine, de ses indicateurs à l&rsquo;arbitrage des demandes.
      </p>

      <p>
        J&rsquo;ai fait livrer la création automatique du dossier quand un hôte annule. L&rsquo;équipe support le créait à la main.
      </p>

      <AnnulerEchange lang="fr" />

      <p>
        L&rsquo;outil a aussi remplacé le Google Sheet où vivaient les incidents : compensation, échanges avec le membre et virement se suivent au même dossier.
      </p>
    </StoryPage>
  )
}
