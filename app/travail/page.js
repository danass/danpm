import Page from '@/app/components/edito/Page'
import { Intro, Section } from '@/app/components/edito/Blocks'
import { StoryLinks, Story, Tools, Facts } from '@/app/components/edito/Story'
import { Piliers, Trajets } from '@/app/components/edito/Maquettes'
import { STORIES_EN } from '@/data/stories'
import { langMeta } from '@/lib/i18n'

export const metadata = {
  title: 'Work · Daniel Assayag',
  description:
    "Stories drawn from my weekly reports at HomeExchange: fraud prevention, back-office rebuild, support automation. And the method.",
  ...langMeta('en', '/travail'),
}

const TOOLS = [
  { href: '/travail/staging-wizard', what: 'Create a complete test account', gain: '5 min → 15 s' },
  { what: 'Collect and track feedback from the 200 agents, linked to tickets', gain: '55 reports, 43 fixed' },
  { what: 'Compile the weekly report', gain: '10 sources → 1 document' },
  { what: 'Notify the agents affected by a change, based on usage data', gain: '1 command' },
  { what: 'Process a list of fraudulent accounts in bulk', gain: 'used during the May wave' },
  { what: 'Estimate the gains of an automation before launching it (hours, euros, scenarios)', gain: '1 interactive page' },
  { what: 'Track agent satisfaction and requests live, wired into Slack', gain: '1 dashboard' },
  { what: 'Trigger an automatic pull request from a ticket labeled “ai-ready”', gain: 'from ticket to PR' },
  { what: 'Measure the product team’s adoption of AI tools', gain: '1 dashboard' },
]

const FACTS = [
  { label: 'Features shipped in the back-office in 2026', value: '36' },
  { label: 'Agents who opened the back-office in a month', value: '213 (518 unique users)' },
  { label: 'Tickets closed on the squad’s projects (Sept. 2025 → July 2026)', value: '432' },
  { label: 'Scammer tag coverage', value: '~30% → ~100%' },
  { label: 'Agent hours saved by the scam automation in 2026', value: '~890, 760 of them during the wave' },
  { label: 'Scam alert messages sent during the month of the wave', value: '~45,000' },
  { label: 'Internal satisfaction with the back-office', value: '8.5/10, up from 6.2' },
]

export default function Work() {
  return (
    <Page lang="en" path="/travail">

      <Intro>
        <h1 className="ton-nom">What I changed for the agents of <span className="nom">HomeExchange</span>.</h1>
      </Intro>

      <Section id="travail" eyebrow="Stories">
        <StoryLinks stories={STORIES_EN} lang="en" />
      </Section>

      <Section id="piliers" eyebrow="Pillars">
        <Piliers lang="en" />
        <Trajets lang="en" />
      </Section>

      <Section id="methode" eyebrow="Method">
        <Story title="How I work">
          <p>
            Team process is kept to a minimum: a hybrid daily, a retrospective every six
            weeks, everything else asynchronous (Looms, written updates, dedicated
            channels).
          </p>
          <p>
            Every Friday, a report reconstructs what the team shipped that week: bugs,
            requests, decisions, incidents. It draws on our conversations, our tickets, our
            code and our meeting transcripts. An open
            topic comes back week after week until it is resolved. The stories on this
            page come from there.
          </p>
          <p>
            Every release aimed at support agents is documented for them: an inventory of
            the back-office features, and an FAQ of short videos sorted by theme (blocking
            an account and recording the reason, editing an exchange, managing coupons).
          </p>
          <p>
            The repos for the back-office, the API and the access layer are cloned
            locally. Before writing a ticket, I read the code: every business rule I state
            is checked in the source, and tickets reach the developers already scoped,
            with usage tracking and access rights required from the spec onward. On
            uncertain topics, I first code a prototype wired to real data: listing
            pre-fill and the search page both existed as prototypes before they were
            specified.
          </p>
          <p>
            I test every shipped ticket on its branch&rsquo;s test environment, with the
            ticket and the code open side by side, and I describe bugs down to the
            timestamp from a screen recording. For numbers, I build my SQL queries in Metabase, on the
            tables&rsquo; real schemas, and I only keep a result when two sources agree.
          </p>
          <p>When a task comes up too often, I turn it into a tool:</p>
          <Tools items={TOOLS} />
        </Story>
      </Section>

      <Section id="reperes" eyebrow="Key figures">
        <Facts items={FACTS} />
      </Section>

    </Page>
  )
}
