import StoryPage from '@/app/components/edito/StoryPage'
import { Club } from '@/app/components/edito/Maquettes'
import { langMeta } from '@/lib/i18n'

export const metadata = {
  title: 'Clubs · Daniel Assayag',
  description:
    "Fixing HomeExchange club membership, then tooling club management.",
  ...langMeta('en', '/travail/clubs'),
}

export default function Clubs() {
  return (
    <StoryPage
      lang="en"
      slug="clubs"
      tag={<>Clubs</>}
      title={<>Fixing club membership, then tooling club management</>}
      stat={{ value: <>11</>, label: <>languages per club, managed without a developer</> }}
    >
      <p>
        A bug prevented members from joining a club. I found the cause: the sign-up cookie was set on one domain, login happened on another, and the membership never completed. We rebuilt the journey around a single-use link sent by email.
      </p>

      <p>
        Creating or editing a club went through a developer, directly in the database. It is now a back-office screen, and marketing launches its partnerships alone.
      </p>

      <Club lang="en" />

      <p>
        Making this data visible showed that two clubs in three had no membership criteria. I brought every team together to decide: no redesign this year, a database clean-up and short iterations.
      </p>
    </StoryPage>
  )
}
