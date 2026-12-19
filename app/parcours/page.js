import Page from '@/app/components/edito/Page'
import { Intro, Section, CvLine } from '@/app/components/edito/Blocks'
import { Modem } from '@/app/components/edito/Signal'
import { langMeta } from '@/lib/i18n'

export const metadata = {
  title: 'About · Daniel Assayag',
  description:
    "Linux at 12 in Morocco, Casablanca's hacker groups, then fraud at HomeExchange.",
  ...langMeta('en', '/parcours'),
}

export default function Parcours() {
  return (
    <Page lang="en" path="/parcours">

      <Intro>
        <h1 className="ton-nom">I installed Linux at 12, in Morocco.</h1>
        <Modem lang="en" />
      </Intro>

      <Section>
        <div className="story">
      <p>
        At 14, in Casablanca, I hung out with groups that defaced websites. We exploited flaws in IIS and Windows NT4, and our pages ended up archived on Zone-H. It left me with a reflex: faced with a system, I first look for the way around it.
      </p>
      <p>
        Two years earlier, I had installed Red Hat on a 166&nbsp;MHz Pentium. Getting online meant configuring a 33.6K modem yourself. One day I typed a command and the modem started to whistle: the machine had answered me. I have not stopped since.
      </p>
      <p>
        I then studied literature at the Sorbonne and art at the Beaux-Arts in Paris, ran a university fablab, and built software that authenticates diplomas. At HomeExchange, when nearly 15,000 fake accounts arrived within days, the Casablanca reflex was useful from the other side.
      </p>
        </div>
        <CvLine>
          <a href="/travail/anti-fraude">The May 2026 attack</a>
          <a href="/cv">Full CV</a>
        </CvLine>
      </Section>

    </Page>
  )
}
