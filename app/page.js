import Page, { FOOTER_HOME } from '@/app/components/edito/Page'
import { Intro, CvLine, Section } from '@/app/components/edito/Blocks'
import { StoryLinks, Outro } from '@/app/components/edito/Story'
import { STORIES_EN } from '@/data/stories'
import { langMeta } from '@/lib/i18n'

export const metadata = {
  title: 'Daniel Assayag · Product Manager',
  description:
    "Product manager of the Operations squad at HomeExchange. Back-office, internal tools, fraud prevention, support automation.",
  openGraph: {
    title: 'Daniel Assayag · Product Manager',
    description:
      "I design internal tools that remove manual work from HomeExchange’s customer support, and AI agents that speed up the product team’s work.",
    type: 'profile',
    locale: 'en_US',
    alternateLocale: 'fr_FR',
  },
  alternates: langMeta('en', '/').alternates,
}

export default function Home() {
  return (
    <Page navLabel="Main navigation" footer={FOOTER_HOME} lang="en" path="/">

      <Intro>
        <h1 className="ton-nom">I design internal tools that remove manual work from <span className="nom">HomeExchange</span>’s customer support, and AI agents that speed up the product team’s work.</h1>
        <CvLine>
          <a href="/Daniel_Assayag_CV.pdf">Download the CV (PDF)</a>
          <a href="/cv">Full CV online</a>
        </CvLine>
      </Intro>

      <Section id="apercu" eyebrow="Stories">
        <StoryLinks stories={STORIES_EN} lang="en" />
        <CvLine>
          <a href="/travail">The method and the key figures →</a>
        </CvLine>
      </Section>

      <Outro eyebrow="Working together" cta="Write to me" lang="en" />

    </Page>
  )
}
