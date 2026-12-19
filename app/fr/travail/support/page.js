import StoryPage from '@/app/components/edito/StoryPage'
import { Caution, Remboursement } from '@/app/components/edito/Maquettes'
import { langMeta } from '@/lib/i18n'

export const metadata = {
  title: 'Support · Daniel Assayag',
  description:
    "Ramener un remboursement de neuf minutes à un clic, chez HomeExchange.",
  ...langMeta('fr', '/travail/support'),
}

export default function Support() {
  return (
    <StoryPage
      lang="fr"
      slug="support"
      tag={<>Paiements</>}
      title={<>Réunir les cinq étapes d&rsquo;un remboursement en une action</>}
      stat={{ value: <>9 min</>, label: <>par remboursement d&rsquo;adhésion, mesurées ticket par ticket</> }}
    >
      <p>
        Rembourser une adhésion demande cinq étapes : ouvrir la console de paiement, désactiver l&rsquo;abonnement, retirer les points, remplir un tableur, répondre au ticket. Les agents déclaraient cinq minutes. J&rsquo;en ai mesuré neuf, sur les traces Zendesk et back-office.
      </p>

      <p>
        J&rsquo;ai conçu une demande unique qui enchaîne le tout. L&rsquo;agent ne touche jamais à la console de paiement, et rien ne part sans validation.
      </p>

      <Remboursement lang="fr" />

      <p>
        La capture de caution suit le même modèle. Une carte peut refuser : l&rsquo;agent relance depuis le back-office.
      </p>

      <Caution lang="fr" />

      <p>
        Viennent ensuite les virements SEPA, exécutés depuis le Resolution Center sans ressaisir l&rsquo;IBAN.
      </p>
    </StoryPage>
  )
}
