import Page from '@/app/components/edito/Page'
import { Intro, Section, CvLine } from '@/app/components/edito/Blocks'
import { Modem } from '@/app/components/edito/Signal'
import { langMeta } from '@/lib/i18n'

export const metadata = {
  title: 'Parcours · Daniel Assayag',
  description:
    "Linux à 12 ans au Maroc, les groupes de hackers de Casablanca, puis la fraude chez HomeExchange.",
  ...langMeta('fr', '/parcours'),
}

export default function Parcours() {
  return (
    <Page lang="fr" path="/parcours">

      <Intro>
        <h1 className="ton-nom">J&rsquo;ai installé Linux à 12 ans, au Maroc.</h1>
        <Modem />
      </Intro>

      <Section>
        <div className="story">
      <p>
        À 14 ans, à Casablanca, je traînais avec des groupes qui défaçaient des sites. On exploitait les failles d&rsquo;IIS et de Windows NT4, et nos pages finissaient archivées sur Zone-H. J&rsquo;en ai gardé un réflexe : devant un système, je cherche d&rsquo;abord par où on peut le contourner.
      </p>
      <p>
        Deux ans plus tôt, j&rsquo;avais installé une Red Hat sur un Pentium 166&nbsp;MHz. Pour aller sur Internet, il fallait configurer soi-même un modem 33.6K. Un jour, j&rsquo;ai tapé une commande et le modem s&rsquo;est mis à siffler : la machine m&rsquo;avait répondu. Je n&rsquo;ai pas arrêté depuis.
      </p>
      <p>
        J&rsquo;ai ensuite étudié les lettres à la Sorbonne et l&rsquo;art aux Beaux-Arts de Paris, tenu un fablab à l&rsquo;université, puis développé un logiciel qui authentifie les diplômes. Chez HomeExchange, quand près de 15&nbsp;000 faux comptes sont arrivés en quelques jours, le réflexe de Casablanca a servi de l&rsquo;autre côté.
      </p>
        </div>
        <CvLine>
          <a href="/fr/travail/anti-fraude">L&rsquo;attaque de mai 2026</a>
          <a href="/fr/cv">CV complet</a>
        </CvLine>
      </Section>

    </Page>
  )
}
