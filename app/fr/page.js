import Page, { FOOTER_HOME } from '@/app/components/edito/Page'
import { Intro, CvLine, Section } from '@/app/components/edito/Blocks'
import { StoryLinks, Outro } from '@/app/components/edito/Story'
import { STORIES } from '@/data/stories'
import { langMeta } from '@/lib/i18n'

export const metadata = {
  title: 'Daniel Assayag · Product Manager',
  description:
    "Product manager de la squad Operations chez HomeExchange. Back-office, outils internes, anti-fraude, automatisation du support.",
  openGraph: {
    title: 'Daniel Assayag · Product Manager',
    description:
      "Je conçois des outils internes qui font disparaître le travail manuel du service client de HomeExchange, et des agents IA qui accélèrent le travail de l’équipe produit.",
    type: 'profile',
    locale: 'fr_FR',
    alternateLocale: 'en_US',
  },
  alternates: langMeta('fr', '/').alternates,
}

export default function Home() {
  return (
    <Page navLabel="Navigation principale" footer={FOOTER_HOME} path="/">

      <Intro>
        <h1 className="ton-nom">Je conçois des outils internes qui font disparaître le travail manuel du service client de <span className="nom">HomeExchange</span>, et des agents IA qui accélèrent le travail de l’équipe produit.</h1>
        <CvLine>
          <a href="/Daniel_Assayag_CV_fr.pdf">Télécharger le CV (PDF)</a>
          <a href="/fr/cv">CV complet en ligne</a>
        </CvLine>
      </Intro>

      <Section id="apercu" eyebrow="Histoires">
        <StoryLinks stories={STORIES} />
        <CvLine>
          <a href="/fr/travail">La méthode et les repères chiffrés →</a>
        </CvLine>
      </Section>

      <Outro eyebrow="Travailler ensemble" cta="Écrivez-moi" />

    </Page>
  )
}
