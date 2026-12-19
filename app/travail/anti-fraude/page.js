import StoryPage from '@/app/components/edito/StoryPage'
import { Figure, Barres } from '@/app/components/edito/Charts'
import { AlerteScam, AlertesManuelles, FriseAttaque, NomPiege } from '@/app/components/edito/Maquettes'
import { langMeta } from '@/lib/i18n'

export const metadata = {
  title: 'Fraud · Daniel Assayag',
  description:
    "Recognising and closing nearly 15,000 fake accounts at HomeExchange, then stopping the next wave.",
  ...langMeta('en', '/travail/anti-fraude'),
}

// Registre KPI : SCAM-08 à SCAM-10 (heures,
// recalées le 11/12/2026 : 760 h en mai, 17 h un mois normal, rien avant la
// mise en production du 27 avril).
const HEURES = ["Jan.", "Feb.", "Mar.", "Apr.", "May", "June", "July", "Aug.", "Sept.", "Oct.", "Nov.", "Dec."]
  .map((label, i) => ({ label, value: i < 3 ? 0 : i === 4 ? 760 : 17, mark: i === 4, note: i === 4 ? '760 h' : '' }))

export default function Fraud() {
  return (
    <StoryPage
      lang="en"
      slug="anti-fraude"
      tag={<>Fraud</>}
      title={<>Telling nearly 15,000 fake accounts from the real ones</>}
      stat={{ value: <>1,900 → 55</>, label: <>alerts written by hand each month, before and after the automation</> }}
    >
      <p>
        Fraudsters contact our members to get them to pay outside the platform. Agents used to warn each possible victim by hand, from the fraudster&rsquo;s own account. I specified the automation of the whole chain: when an agent flags an account as fraudulent, the system alerts every member in contact with it, blocks the account, removes its listings and ends its sessions.
      </p>

      <AlerteScam lang="en" />

      <p>
        It went live in late April 2026. A week later, a coordinated attack created nearly 15,000 fake accounts, many of them posing as HomeExchange&rsquo;s verification team.
      </p>

      <NomPiege lang="en" />

      <p>
        My first SQL query returned tens of thousands of accounts, almost all legitimate: Russian, Arabic or Greek names, couples, iPhone apostrophes. Blocking on that basis would have shut out real members. I went through the cases and kept what a real name almost never contains: two alphabets in the same field, or an invisible character.
      </p>
      <p>
        Nothing was in place to handle that many accounts at once. I wrote a script that fed the list to the automation: each account was closed and each contacted member was warned, about 45,000 messages that month.
      </p>
      <p>
        The next wave still had to be stopped. I ran the discovery, proposed rejecting these names at sign-up, and kept pushing until it was built. More than 11,000 accounts with trapped names had been created in May. There have been none since June.
      </p>

      <FriseAttaque lang="en" />

      <AlertesManuelles lang="en" />

      <Figure caption="Agent hours avoided by the automation in 2026: 760 during the attack, 17 in a normal month." status="modeled from measured volumes">
        <Barres ariaLabel="Agent hours avoided per month in 2026: 760 in May, about 17 in the following months" bars={HEURES} unit=" h" />
      </Figure>

      <p>
        I am now preparing detection: clear cases blocked without an agent, doubtful ones sent to human review, and a member blocked by mistake restored.
      </p>
    </StoryPage>
  )
}
