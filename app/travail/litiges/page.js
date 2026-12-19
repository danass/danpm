import StoryPage from '@/app/components/edito/StoryPage'
import { AnnulerEchange } from '@/app/components/edito/Maquettes'
import { langMeta } from '@/lib/i18n'

export const metadata = {
  title: 'Disputes · Daniel Assayag',
  description:
    "The HomeExchange Resolution Center: the dispute case opens as soon as a host cancels.",
  ...langMeta('en', '/travail/litiges'),
}

export default function Disputes() {
  return (
    <StoryPage
      lang="en"
      slug="litiges"
      tag={<>Disputes</>}
      title={<>Opening the dispute case as soon as a host cancels</>}
      stat={{ value: <>86%</>, label: <>member satisfaction on disputes in June</> }}
    >
      <p>
        The Resolution Center handles disputes and deposit guarantees between members. I took over the domain, from its metrics to deciding which requests get built.
      </p>

      <p>
        I had automatic case creation shipped for when a host cancels. Support used to create the case by hand.
      </p>

      <AnnulerEchange lang="en" />

      <p>
        The tool also replaced the Google Sheet where incidents lived: compensation, exchanges with the member and payout are tracked in the same case.
      </p>
    </StoryPage>
  )
}
