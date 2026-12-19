import StoryPage from '@/app/components/edito/StoryPage'
import { Mandat } from '@/app/components/edito/Maquettes'
import { langMeta } from '@/lib/i18n'

export const metadata = {
  title: 'Agents IA · Daniel Assayag',
  description:
    "Quand un agent IA agit avec la session d'une personne, la détection de fraude doit juger l'action et l'autorisation.",
  ...langMeta('fr', '/travail/agents-ia'),
}

export default function AgentsIa() {
  return (
    <StoryPage
      lang="fr"
      slug="agents-ia"
      tag={<>Agents IA</>}
      title={<>Qui agit, et au nom de qui ?</>}
    >
      <p>
        La détection de fraude reposait sur une question : humain ou robot ? Elle ne suffit plus. Un agent IA peut ouvrir mon navigateur, avec ma session et mon adresse IP, et réserver à ma place. C&rsquo;est un robot, et il est légitime. Un fraudeur peut utiliser le même outil.
      </p>
      <p>
        J&rsquo;ai rencontré ce problème chez HomeExchange, avec des humains. Pour reloger un membre, les agents du support se connectaient à son compte et écrivaient à sa place. L&rsquo;hôte qui recevait le message ne pouvait pas savoir qui parlait. J&rsquo;ai conçu l&rsquo;inverse : HomeExchange écrit en son nom, et un journal garde l&rsquo;auteur de chaque action.
      </p>
      <p>
        Je partirais du même principe pour les agents IA. Un agent se déclare, agit dans les limites fixées par la personne et laisse une trace. Celui qui se déclare passe plus facilement ; payer, changer d&rsquo;email ou créer une clé d&rsquo;API demande toujours une confirmation humaine.
      </p>

      <Mandat lang="fr" />

      <p>
        Un agent qui utilise la vraie session sans se déclarer ne sera pas détecté de façon fiable. Il faut donc aussi limiter ce qu&rsquo;un compte neuf peut dépenser, et relever ce plafond à mesure que ses paiements passent.
      </p>
    </StoryPage>
  )
}
