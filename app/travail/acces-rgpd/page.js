import StoryPage from '@/app/components/edito/StoryPage'
import { Capacites, Journal } from '@/app/components/edito/Maquettes'
import { langMeta } from '@/lib/i18n'

export const metadata = {
  title: 'Access & GDPR · Daniel Assayag',
  description:
    "Bringing order to roles and access in the HomeExchange back-office.",
  ...langMeta('en', '/travail/acces-rgpd'),
}

export default function AccessGdpr() {
  return (
    <StoryPage
      lang="en"
      slug="acces-rgpd"
      tag={<>Access</>}
      title={<>Knowing who changed what in the back-office</>}
    >
      <p>
        With a specialist GDPR firm, I moved the back-office to a role-based model. An account can hold several roles, and the account list was cleaned up.
      </p>

      <Capacites lang="en" />

      <p>
        I also designed the change log. After an account takeover or internal misuse, what happened can be reconstructed.
      </p>

      <Journal lang="en" />
    </StoryPage>
  )
}
