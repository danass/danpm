import StoryPage from '@/app/components/edito/StoryPage'
import { Mandat } from '@/app/components/edito/Maquettes'
import { langMeta } from '@/lib/i18n'

export const metadata = {
  title: 'AI agents · Daniel Assayag',
  description:
    "When an AI agent acts with a person's session, fraud detection has to judge the action and the authorisation.",
  ...langMeta('en', '/travail/agents-ia'),
}

export default function AiAgents() {
  return (
    <StoryPage
      lang="en"
      slug="agents-ia"
      tag={<>AI agents</>}
      title={<>Who is acting, and on whose behalf?</>}
    >
      <p>
        Fraud detection used to rest on one question: human or bot? It is no longer enough. An AI agent can open my browser, with my session and my IP address, and book for me. It is a bot, and it is legitimate. A fraudster can use the same tool.
      </p>
      <p>
        I met this problem at HomeExchange, with humans. To rehouse a member, support agents logged into their account and wrote in their place. The host receiving the message could not tell who was speaking. I designed the opposite: HomeExchange writes in its own name, and a log keeps the author of every action.
      </p>
      <p>
        I would start from the same principle for AI agents. An agent declares itself, acts within limits set by the person and leaves a trace. One that declares itself gets through more easily; paying, changing an email or creating an API key always asks for a human confirmation.
      </p>

      <Mandat lang="en" />

      <p>
        An agent using the real session without declaring itself will not be detected reliably. So what a new account can spend must also be capped, and the cap raised as its payments clear.
      </p>
    </StoryPage>
  )
}
