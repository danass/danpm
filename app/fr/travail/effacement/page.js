import StoryPage from '@/app/components/edito/StoryPage'
import { Facts } from '@/app/components/edito/Story'
import { AvisTroisEtats } from '@/app/components/edito/Maquettes'
import { langMeta } from '@/lib/i18n'

export const metadata = {
  title: 'RGPD · Daniel Assayag',
  description:
    "Supprimer ou anonymiser les données d'un membre sans casser l'historique des autres.",
  ...langMeta('fr', '/travail/effacement'),
}

const CAS = [
  { label: 'Avis laissé à un hôte', value: 'anonymisé' },
  { label: 'Conversation avec un autre membre', value: 'anonymisée' },
  { label: 'Montant et date d’un paiement', value: 'gardés' },
  { label: 'IBAN', value: 'masqué, avec une empreinte' },
  { label: 'Favoris, alertes, recherches', value: 'supprimés' },
]

export default function Effacement() {
  return (
    <StoryPage
      lang="fr"
      slug="effacement"
      tag={<>RGPD</>}
      title={<>Effacer un membre sans casser l&rsquo;historique des autres</>}
    >
      <p>
        Supprimer un compte paraît simple, jusqu&rsquo;à ce qu&rsquo;on regarde qui en dépend : l&rsquo;avis laissé à un hôte, une conversation, un parrainage, un paiement. J&rsquo;ai passé en revue 18 cas dans le code et maquetté chaque écran en trois états : aujourd&rsquo;hui, après suppression, avec le correctif.
      </p>

      <AvisTroisEtats lang="fr" />

      <p>
        La règle que j&rsquo;en ai tirée : on supprime ce que seul le membre voyait, on anonymise ce que d&rsquo;autres voient ou ce qu&rsquo;un paiement oblige à garder. L&rsquo;avis reste, son auteur devient « Compte expiré ».
      </p>

      <Facts items={CAS} />

      <p>
        L&rsquo;empreinte de l&rsquo;IBAN permet de suivre un versement sans conserver le numéro. Les textes libres restent le point difficile, parce qu&rsquo;un avis peut contenir un nom : cette décision revient au délégué à la protection des données.
      </p>
    </StoryPage>
  )
}
