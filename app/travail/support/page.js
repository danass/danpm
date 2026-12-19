import StoryPage from '@/app/components/edito/StoryPage'
import { Caution, Remboursement } from '@/app/components/edito/Maquettes'
import { langMeta } from '@/lib/i18n'

export const metadata = {
  title: 'Support · Daniel Assayag',
  description:
    "Turning a nine-minute refund into one click, at HomeExchange.",
  ...langMeta('en', '/travail/support'),
}

export default function Support() {
  return (
    <StoryPage
      lang="en"
      slug="support"
      tag={<>Payments</>}
      title={<>Bringing the five steps of a refund into one action</>}
      stat={{ value: <>9 min</>, label: <>per membership refund, measured ticket by ticket</> }}
    >
      <p>
        Refunding a membership takes five steps: open the payment console, deactivate the subscription, remove the points, fill in a spreadsheet, reply to the ticket. Agents reported five minutes. I measured nine, from Zendesk and back-office traces.
      </p>

      <p>
        I designed a single request that chains it all. The agent never touches the payment console, and nothing goes out without approval.
      </p>

      <Remboursement lang="en" />

      <p>
        Deposit capture follows the same model. A card can be declined: the agent retries from the back-office.
      </p>

      <Caution lang="en" />

      <p>
        SEPA transfers come next, run from the Resolution Center without retyping the IBAN.
      </p>
    </StoryPage>
  )
}
