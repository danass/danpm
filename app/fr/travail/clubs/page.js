import StoryPage from '@/app/components/edito/StoryPage'
import { Club } from '@/app/components/edito/Maquettes'
import { langMeta } from '@/lib/i18n'

export const metadata = {
  title: 'Clubs · Daniel Assayag',
  description:
    "Réparer l'adhésion aux clubs HomeExchange, puis outiller leur gestion.",
  ...langMeta('fr', '/travail/clubs'),
}

export default function Clubs() {
  return (
    <StoryPage
      lang="fr"
      slug="clubs"
      tag={<>Clubs</>}
      title={<>Réparer l&rsquo;adhésion aux clubs, puis outiller leur gestion</>}
      stat={{ value: <>11</>, label: <>langues par club, gérées sans développeur</> }}
    >
      <p>
        Un bug empêchait de rejoindre un club. J&rsquo;en ai trouvé la cause : le cookie d&rsquo;inscription était posé sur un domaine, la connexion se faisait sur un autre, et l&rsquo;adhésion ne se terminait jamais. Nous avons reconstruit le parcours autour d&rsquo;un lien à usage unique envoyé par email.
      </p>

      <p>
        Créer ou modifier un club passait par un développeur, directement dans la base. C&rsquo;est devenu un écran du back-office, et le marketing lance ses partenariats seul.
      </p>

      <Club lang="fr" />

      <p>
        Rendre ces données visibles a révélé que deux clubs sur trois n&rsquo;avaient aucun critère d&rsquo;adhésion. J&rsquo;ai réuni toutes les équipes pour trancher : pas de refonte cette année, un nettoyage de la base et des itérations courtes.
      </p>
    </StoryPage>
  )
}
