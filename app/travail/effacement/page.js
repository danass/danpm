import StoryPage from '@/app/components/edito/StoryPage'
import { Facts } from '@/app/components/edito/Story'
import { AvisTroisEtats } from '@/app/components/edito/Maquettes'
import { langMeta } from '@/lib/i18n'

export const metadata = {
  title: 'GDPR · Daniel Assayag',
  description:
    "Deleting or anonymising a member's data without breaking everyone else's history.",
  ...langMeta('en', '/travail/effacement'),
}

const CAS = [
  { label: 'Review left for a host', value: 'anonymised' },
  { label: 'Conversation with another member', value: 'anonymised' },
  { label: 'Amount and date of a payment', value: 'kept' },
  { label: 'IBAN', value: 'masked, with a fingerprint' },
  { label: 'Favourites, alerts, searches', value: 'deleted' },
]

export default function Erasure() {
  return (
    <StoryPage
      lang="en"
      slug="effacement"
      tag={<>GDPR</>}
      title={<>Erasing a member without breaking everyone else&rsquo;s history</>}
    >
      <p>
        Deleting an account looks simple until you see who depends on it: the review left for a host, a conversation, a referral, a payment. I went through 18 cases in the code and mocked up each screen in three states: today, after deletion, with the fix.
      </p>

      <AvisTroisEtats lang="en" />

      <p>
        The rule I drew from it: delete what only the member could see, anonymise what others see or what a payment requires us to keep. The review stays, its author becomes “Expired account”.
      </p>

      <Facts items={CAS} />

      <p>
        The IBAN fingerprint makes it possible to trace a payout without keeping the number. Free text remains the hard part, because a review can contain a name: that decision belongs to the data protection officer.
      </p>
    </StoryPage>
  )
}
