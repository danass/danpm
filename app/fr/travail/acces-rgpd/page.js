import StoryPage from '@/app/components/edito/StoryPage'
import { Capacites, Journal } from '@/app/components/edito/Maquettes'
import { langMeta } from '@/lib/i18n'

export const metadata = {
  title: 'Accès & RGPD · Daniel Assayag',
  description:
    "Remettre de l'ordre dans les rôles et les accès du back-office HomeExchange.",
  ...langMeta('fr', '/travail/acces-rgpd'),
}

export default function AccesRgpd() {
  return (
    <StoryPage
      lang="fr"
      slug="acces-rgpd"
      tag={<>Accès</>}
      title={<>Savoir qui a changé quoi dans le back-office</>}
    >
      <p>
        Avec un cabinet spécialisé RGPD, j&rsquo;ai fait passer le back-office à un modèle par rôles. Un compte peut en cumuler plusieurs, et la liste des comptes a été nettoyée.
      </p>

      <Capacites lang="fr" />

      <p>
        J&rsquo;ai aussi conçu le journal des modifications. Après un compte volé ou un abus interne, on peut reconstituer ce qui s&rsquo;est passé.
      </p>

      <Journal lang="fr" />
    </StoryPage>
  )
}
