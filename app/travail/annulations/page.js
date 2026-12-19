import StoryPage from '@/app/components/edito/StoryPage'
import { MessageHote, ParcoursAgent, TriHotes } from '@/app/components/edito/Maquettes'
import { langMeta } from '@/lib/i18n'

export const metadata = {
  title: 'Cancellations · Daniel Assayag',
  description:
    "Automating the replacement search after a host cancellation at HomeExchange.",
  ...langMeta('en', '/travail/annulations'),
}

export default function Cancellations() {
  return (
    <StoryPage
      lang="en"
      slug="annulations"
      tag={<>Cancellations</>}
      title={<>Automating the replacement search after a cancellation</>}
      stat={{ value: <>34 min</>, label: <>of agent time per case on average, measured in the tools</> }}
    >
      <p>
        When a host cancels a stay, an agent helps the member find another home. They log into the member&rsquo;s account, redo the search and write to hosts one by one, in the member&rsquo;s place.
      </p>

      <ParcoursAgent lang="en" />

      <p>
        The bottleneck is how many hosts get contacted and how fast the first contact goes out. With our designer, I designed a search wired to the site&rsquo;s engine, whose order the agent controls.
      </p>

      <TriHotes lang="en" />

      <p>
        The message changes author too. Nobody needs to enter a member&rsquo;s account to talk to a host any more.
      </p>

      <MessageHote lang="en" />
    </StoryPage>
  )
}
