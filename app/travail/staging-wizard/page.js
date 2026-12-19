import StoryPage from '@/app/components/edito/StoryPage'
import { Terminal } from '@/app/components/edito/Maquettes'
import { Shot } from '@/app/components/edito/Story'
import { langMeta } from '@/lib/i18n'

export const metadata = {
  title: 'StagingWizard · Daniel Assayag',
  description:
    "How StagingWizard came about and how it works: the internal tool I coded to create a complete HomeExchange test account in 15 seconds instead of 5 minutes.",
  ...langMeta('en', '/travail/staging-wizard'),
}

export default function StagingWizard() {
  return (
    <StoryPage
      lang="en"
      slug="staging-wizard"
      tag={<>Internal tools</>}
      title={<>Creating a complete HomeExchange test account in 15 seconds</>}
      stat={{ value: <>5 min → 15 s</>, label: <>for a complete test account</> }}
    >
      <p>
        To test a ticket, I need the right account: new, with a live listing, subscribed, or a pair ready to exchange. Building it by hand took five minutes, several times a day. I coded StagingWizard to remove that task.
      </p>

      <Shot src="/travail/staging-wizard-identity.png" alt="StagingWizard interface: module list, planned steps and Identity module form" width={1400} height={875}>
        The modules to tick, the planned steps and the Identity module form.
      </Shot>

      <p>
        You tick the modules you need, and the tool runs about twenty steps. Those writing to the same account run in sequence, the others in parallel. A developer on the team set up the infrastructure.
      </p>

      <Terminal lang="en" />
    </StoryPage>
  )
}
