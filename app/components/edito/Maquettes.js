// Les écrans et schémas des histoires, redessinés pour le site. Les noms, les
// montants et les numéros sont inventés : ne jamais y mettre ceux de collègues,
// de prestataires ou de membres. Servent aux pages /travail et au panneau du CV.
import { Figure, Serie, Barres } from './Charts'
import { Lettres } from './Signal'

const tr = (lang) => (fr, en) => (lang === 'fr' ? fr : en)

// Le cadre commun. role="img" : le dessin se lit par sa légende.
function Ecran({ caption, lang, schema = false, children }) {
  const t = tr(lang)
  return (
    <figure className="ecran">
      <div className="scene" role="img" aria-label={caption}>{children}</div>
      <figcaption>{caption} <small>({schema ? t('schéma', 'diagram') : t('maquette, noms fictifs', 'mockup, fictional names')})</small></figcaption>
    </figure>
  )
}
const Carte = ({ titre, sous, className = '', children }) => (
  <div className={`carte ${className}`}>
    {titre ? <div className="c-titre">{titre}</div> : null}
    {sous ? <div className="c-sous">{sous}</div> : null}
    {children}
  </div>
)
const Boutons = ({ non, oui }) => <div className="c-btns"><span>{non}</span><span className="oui">{oui}</span></div>
const Champ = ({ nom, children }) => <div className="c-champ"><small>{nom}</small><div>{children}</div></div>
const Puce = ({ ton = '', children }) => <span className={`puce ${ton}`}>{children}</span>

// Une frise : { date, titre, texte?, fort? }
export function Frise({ items, label }) {
  return (
    <ol className="frise" aria-label={label}>
      {items.map((e, i) => (
        <li key={i} className={e.fort ? 'fort' : undefined}>
          <span className="quand">{e.date}</span>
          <span className="quoi"><b>{e.titre}</b>{e.texte ? <span>{e.texte}</span> : null}</span>
        </li>
      ))}
    </ol>
  )
}

/* ── Fraude ───────────────────────────────────────────────────────────── */
export function NomPiege({ lang = 'fr' }) {
  const t = tr(lang)
  const mot = [...'Verification'].map((c) => ({ c }))
  mot[1] = { c: '\u0435', piege: t('cyrillique', 'Cyrillic') }          // U+0435
  mot.splice(6, 0, { c: '', piege: 'invisible' })                        // U+200B, dessiné vide
  return (
    <Lettres
      letters={mot}
      ariaLabel={t('Le mot Verification, avec un e cyrillique et un caractère invisible', 'The word Verification, with a Cyrillic e and an invisible character')}
      caption={t('Un nom piégé. À l’œil il se lit « Verification » ; une recherche de texte ne le trouve pas.', 'A booby-trapped name. The eye reads “Verification”; a text search does not find it.')}
    />
  )
}

// SCAM-01
export function AlertesManuelles({ lang = 'fr' }) {
  const t = tr(lang)
  return (
    <Figure caption={t('Messages d’alerte envoyés à la main par les agents, par mois.', 'Alert messages sent by hand by agents, per month.')} status={t('mesuré', 'measured')}>
      <Serie
        ariaLabel={t('Alertes manuelles par mois : environ 1 900 jusqu’en avril 2026, une cinquantaine depuis juin', 'Manual alerts per month: about 1,900 until April 2026, around fifty since June')}
        points={[{ x: 0, y: 1900 }, { x: 0.74, y: 1900 }, { x: 0.8, y: 55 }, { x: 1, y: 55 }]}
        event={{ x: 0.74, text: t('fin avril', 'late April') }}
        yLabels={[{ x: 0, y: 1900, text: t('~1 900 / mois', '~1,900 / month') }, { x: 1, y: 55, text: t('~55 / mois', '~55 / month'), anchor: 'end' }]}
        labels={[{ x: 0, text: t('nov. 2024', 'Nov. 2024') }, { x: 1, text: t('sept. 2026', 'Sept. 2026') }]}
      />
    </Figure>
  )
}

export function AlerteScam({ lang = 'fr' }) {
  const t = tr(lang)
  return (
    <Ecran lang={lang} caption={t('L’agent marque le compte, et chaque membre contacté voit l’avertissement.', 'The agent flags the account, and every contacted member sees the warning.')}>
      <Carte titre={t('Marquer ce compte comme fraudeur ?', 'Flag this account as a scammer?')} sous="Andrea R.">
        <div className="c-liste">
          <span>{t('Sessions coupées, mot de passe changé', 'Sessions ended, password reset')}</span>
          <span>{t('Annonce retirée', 'Listing removed')}</span>
          <span>{t('Emails et notifications arrêtés', 'Emails and notifications stopped')}</span>
        </div>
        <div className="c-note alerte">{t('14 membres en contact seront prévenus.', '14 members in contact will be warned.')}</div>
        <Boutons non={t('Annuler', 'Cancel')} oui={t('Confirmer', 'Confirm')} />
      </Carte>
      <Carte titre="Andrea" sous={t('Conversation fermée', 'Conversation closed')}>
        <div className="bulle">{t('Votre maison est parfaite. On continue par email pour l’acompte ?', 'Your home is perfect. Shall we continue by email for the deposit?')}</div>
        <div className="c-note alerte">{t('Nous avons fermé ce compte. Si on vous demande un paiement par email, contactez-nous.', 'We closed this account. If you are asked for a payment by email, contact us.')}</div>
      </Carte>
    </Ecran>
  )
}

export function FriseAttaque({ lang = 'fr' }) {
  const t = tr(lang)
  return (
    <Frise label={t('L’attaque de mai 2026', 'The May 2026 attack')} items={[
      { date: t('27 avril', '27 April'), titre: t('L’automatisation passe en production', 'The automation goes live') },
      { date: t('4 mai', '4 May'), titre: t('L’attaque commence', 'The attack starts'), texte: t('Je cherche ce que les faux noms ont en commun.', 'I look for what the fake names have in common.'), fort: true },
      { date: t('5 mai', '5 May'), titre: t('Le script de traitement en masse est prêt', 'The bulk-processing script is ready') },
      { date: t('11 mai', '11 May'), titre: t('Le filtre des noms part en déploiement', 'The name filter goes to deployment') },
      { date: t('Depuis juin', 'Since June'), titre: t('Plus aucun compte créé avec ce type de nom', 'No more accounts created with this kind of name') },
    ]} />
  )
}

/* ── Agents IA (proposition) ──────────────────────────────────────────── */
export function Mandat({ lang = 'fr' }) {
  const t = tr(lang)
  return (
    <Ecran lang={lang} caption={t('Ma proposition : la personne fixe le mandat, le journal garde ce que l’agent en a fait.', 'My proposal: the person sets the mandate, the log keeps what the agent did with it.')}>
      <Carte titre={t('Agent de Léa', 'Léa’s agent')} sous={t('Déclaré, agit pour Léa M.', 'Declared, acting for Léa M.')}>
        <div className="c-ligne"><span>{t('Chercher et comparer', 'Search and compare')}</span><Puce ton="ok">{t('seul', 'alone')}</Puce></div>
        <div className="c-ligne"><span>{t('Écrire à un hôte', 'Write to a host')}</span><Puce ton="ok">{t('seul, signé agent', 'alone, signed agent')}</Puce></div>
        <div className="c-ligne"><span>{t('Payer', 'Pay')}</span><Puce ton="att">{t('demande à Léa', 'asks Léa')}</Puce></div>
        <div className="c-ligne"><span>{t('Changer l’email', 'Change the email')}</span><Puce ton="att">{t('demande à Léa', 'asks Léa')}</Puce></div>
      </Carte>
      <Carte titre={t('Journal', 'Log')}>
        <div className="c-ligne"><span>10:02&ensp;{t('3 hôtes contactés', '3 hosts contacted')}</span><Puce>agent</Puce></div>
        <div className="c-ligne"><span>10:14&ensp;{t('paiement proposé', 'payment proposed')}</span><Puce>agent</Puce></div>
        <div className="c-ligne"><span>10:15&ensp;{t('paiement confirmé', 'payment confirmed')}</span><Puce ton="ok">Léa</Puce></div>
        <div className="c-ligne"><span>10:40&ensp;{t('nouvel email refusé', 'new email refused')}</span><Puce ton="non">agent</Puce></div>
      </Carte>
    </Ecran>
  )
}

/* ── RGPD ─────────────────────────────────────────────────────────────── */
export function AvisTroisEtats({ lang = 'fr' }) {
  const t = tr(lang)
  const avis = t('Maison rendue impeccable.', 'House left spotless.')
  return (
    <Ecran lang={lang} caption={t('Le même avis, sur le profil de l’hôte qui l’a reçu.', 'The same review, on the profile of the host who received it.')}>
      <Carte sous={t('Aujourd’hui', 'Today')} titre="Paul M."><div className="etoiles">★★★★★</div><div>{avis}</div></Carte>
      <Carte sous={t('Après suppression', 'After deletion')} className="casse" titre="null"><div className="c-note alerte">{t('La page ne s’affiche plus : l’hôte perd tous ses avis.', 'The page fails to load: the host loses every review.')}</div></Carte>
      <Carte sous={t('Avec l’anonymisation', 'With anonymisation')} titre={t('Compte expiré', 'Expired account')}><div className="etoiles">★★★★★</div><div>{avis}</div></Carte>
    </Ecran>
  )
}

/* ── Back-office ──────────────────────────────────────────────────────── */
export function Satisfaction({ lang = 'fr' }) {
  const t = tr(lang), n = (v) => t(String(v).replace('.', ','), String(v))
  return (
    <Figure caption={t('Note donnée par les agents, sur 10. Entre 10 et 38 réponses par sondage.', 'Score given by agents, out of 10. Between 10 and 38 answers per survey.')} status={t('mesuré', 'measured')}>
      <Barres max={10} ariaLabel={t('Satisfaction : 6,2 avec l’ancien outil, 7,4 en janvier, 8,3 en février, 8,5 en octobre', 'Satisfaction: 6.2 with the old tool, 7.4 in January, 8.3 in February, 8.5 in October')}
        bars={[[t('ancien outil', 'old tool'), 6.2], [t('migration, janv.', 'migration, Jan.'), 7.4], [t('février', 'February'), 8.3], [t('octobre', 'October'), 8.5]].map(([label, value], i) => ({ label, value, note: n(value), mark: i === 3 }))} />
    </Figure>
  )
}
export function FicheMembre({ lang = 'fr' }) {
  const t = tr(lang)
  return (
    <Ecran lang={lang} caption={t('Le taux de réponse, expliqué à l’agent. À côté, un tag qui dit qui suit le cas.', 'The response rate, explained to the agent. Next to it, a tag that says who owns the case.')}>
      <Carte titre={t('Taux de réponse : 80 %', 'Response rate: 80%')} sous={t('8 réponses sur 10 demandes, 3 derniers mois', '8 replies to 10 requests, last 3 months')}>
        <div className="jauge"><i style={{ flex: 8 }} /><i className="b" style={{ flex: 1 }} /><i className="c" style={{ flex: 1 }} /></div>
        <div className="c-ligne"><span>{t('Répondu en moins de 4 jours', 'Replied within 4 days')}</span><b>8</b></div>
        <div className="c-ligne"><span>{t('Refus automatique', 'Auto-declined')}</span><b>1</b></div>
        <div className="c-ligne"><span>{t('Sans réponse', 'Unreplied')}</span><b>1</b></div>
      </Carte>
      <Carte titre={t('Tag : à rappeler', 'Tag: call back')}>
        <div className="c-ligne"><span>{t('Posé le', 'Added')}</span><b>{t('18 nov.', '18 Nov.')}</b></div>
        <div className="c-ligne"><span>{t('Suivi par', 'In charge')}</span><b>Nora B.</b></div>
        <div className="c-ligne"><span>Ticket</span><b>#1042</b></div>
        <div className="c-ligne"><span>{t('Commentaire', 'Comment')}</span><b>{t('Adresse à vérifier', 'Address to check')}</b></div>
      </Carte>
    </Ecran>
  )
}
export function FriseBackOffice({ lang = 'fr' }) {
  const t = tr(lang)
  return (
    <Frise label={t('Une année de back-office', 'A year of back-office')} items={[
      { date: t('Janvier 2026', 'January 2026'), titre: t('Je reprends le back-office', 'I take over the back-office'), texte: t('Avec deux développeurs.', 'With two developers.') },
      { date: t('29 janvier', '29 January'), titre: t('Annuler et modifier un échange', 'Cancel and edit an exchange'), texte: t('Jusque-là, un développeur corrigeait en base.', 'Until then, a developer fixed it in the database.') },
      { date: t('5 février', '5 February'), titre: t('Le parrainage, réglable par les agents', 'Referrals, editable by agents') },
      { date: t('27 avril', '27 April'), titre: t('L’alerte anti-fraude automatique', 'The automatic fraud alert'), fort: true },
      { date: t('Fin mai', 'Late May'), titre: t('La gestion des clubs', 'Club management') },
    ]} />
  )
}
// Les piliers de la roadmap Operations : deux piliers, trois degrés, un socle.
export function Piliers({ lang = 'fr' }) {
  const t = tr(lang)
  const D = [
    [t('Rendu possible', 'Made possible'), t('La fonctionnalité n’existait pas. J’ai permis à l’équipe Member Care de le faire dans l’outil, sans développeur.', 'The feature did not exist. I enabled the Member Care team to do it in the tool, without a developer.'), t('Par exemple : annuler un échange, créer un club', 'For example: cancelling an exchange, setting up a club')],
    [t('En une fois', 'All at once'), t('J’ai permis à l’équipe de traiter en une fois tous les cas d’un même problème.', 'I enabled the team to handle all the cases of a problem in one go.'), t('Par exemple : écrire à 50 hôtes d’un coup', 'For example: writing to 50 hosts at once')],
    [t('Automatique', 'Automatic'), t('J’ai créé des mécanismes qui détectent un problème et agissent, sans intervention.', 'I built mechanisms that detect a problem and act on it, with no one stepping in.'), t('Par exemple : prévenir les victimes d’une fraude', 'For example: warning the victims of a fraud')],
  ]
  return (
    <div className="piliers">
      <div className="pil auto1"><b>{t('Autonomisation', 'Autonomy')}</b></div>
      <div className="pil auto2"><b>{t('Automatisation', 'Automation')}</b></div>
      {D.map(([a, b, c], i) => (
        <div key={i} className={`deg d${i + 1}`}>
          <span className="crans" aria-hidden="true">{[0, 1, 2].map((k) => <i key={k} className={k <= i ? 'on' : ''} />)}</span>
          <small>{t('Degré', 'Level')} {i + 1}</small><b>{a}</b><span>{b}</span><em>{c}</em>
        </div>
      ))}
      <div className="pil secu"><b>{t('Sécurité', 'Security')}</b><span>{t('À chaque degré, l’outil vérifie les droits et trace chaque action, celles du système aussi.', 'At every level, the tool checks rights and logs every action, the system’s too.')}</span></div>
    </div>
  )
}

// D'où part chaque flux, et jusqu'où la roadmap le mène.
export function Trajets({ lang = 'fr' }) {
  const t = tr(lang)
  const F = [[t('Relogement', 'Rehousing'), 1, 3, t('le membre fait sa demande seul', 'the member makes the request alone')], [t('Points', 'Points'), 1, 3, t('ajoutés selon des règles', 'granted by rules')], [t('Fraude', 'Fraud'), 2, 3, t('les cas certains bloqués sans agent', 'clear cases blocked without an agent')], [t('Virements', 'Payouts'), 2, 3, t('exécutés sans ressaisie', 'run without retyping')], [t('Remboursement', 'Refunds'), 1, 2, t('une demande, une validation', 'one request, one approval')], [t('Caution', 'Deposits'), 1, 2, t('capturée et relancée depuis l’outil', 'captured and retried from the tool')]]
  return (
    <figure className="ecran">
      <ul className="trajets">
        <li className="tete" aria-hidden="true"><span /><span className="rail"><i>1</i><i>2</i><i>3</i></span><span /></li>
        {F.map(([n, a, b, x]) => (
          <li key={n}><b>{n}</b>
            <span className="rail" role="img" aria-label={t(`du degré ${a} au degré ${b}`, `from level ${a} to level ${b}`)}>
              <i className="seg" style={{ left: `${(a - 1) * 50}%`, right: `${(3 - b) * 50}%` }} />
              {[1, 2, 3].map((k) => <i key={k} className={k === a ? 'dep' : k === b ? 'arr' : k > a && k < b ? 'mid' : ''} />)}
            </span>
            <span className="x">{x}</span></li>
        ))}
      </ul>
      <figcaption>{t('Le degré de départ de chaque flux, et celui où ma roadmap le mène.', 'The level each flow starts from, and the one my roadmap takes it to.')}</figcaption>
    </figure>
  )
}

// Fonctions livrées en 2026, après la reprise. Source : « Nouveau BO : ce qui
// change » (24/11/2026), lignes livrées en 2026 seulement, pas la migration.
export function Fonctions({ lang = 'fr' }) {
  const t = tr(lang)
  const G = [
    [t('Échanges', 'Exchanges'), t('Annuler, en rendant les points ou non|Modifier dates, invités et maison|Savoir pourquoi un échange est bloqué|Noter à la place d’un membre', 'Cancel, returning the points or not|Edit dates, guests and home|See why an exchange is locked|Rate on a member’s behalf')],
    [t('Fiche membre', 'Member record'), t('Taux de réponse expliqué|Tags avec responsable et ticket|Parrainage et filleuls|Statut d’abonnement', 'Response rate explained|Tags with an owner and a ticket|Referrals|Subscription status')],
    [t('Annonce', 'Listing'), t('Valeur en points au curseur|Photos réordonnées, export HD|Position GPS forcée|Mise en ligne refusée sous 80 %', 'Point value on a slider|Photos reordered, HD export|GPS position override|Publishing refused under 80%')],
    [t('Recherche', 'Search'), t('Par morceau d’email|Filtre par abonnement|Filtre dans une liste de résultats', 'By part of an email|Filter by subscription|Filter within results')],
    [t('Fraude', 'Fraud'), t('Alerte de tous les membres en contact|Compte fermé en une action|Tag unique et tracé', 'Alert to every member in contact|Account closed in one action|Single, logged tag')],
    [t('Clubs et coupons', 'Clubs and coupons'), t('Créer et traduire un club|Membres ajoutés en masse|Paiements d’un coupon', 'Create and translate a club|Members added in bulk|Payments of a coupon')],
  ]
  return (
    <div className="fonctions">
      {G.map(([n, l]) => <div key={n}><b>{n}</b><ul>{l.split('|').map((x) => <li key={x}>{x}</li>)}</ul></div>)}
    </div>
  )
}

export function FicheAnnonce({ lang = 'fr' }) {
  const t = tr(lang)
  return (
    <Ecran lang={lang} caption={t('L’agent trouve un membre avec un morceau d’email, puis règle son annonce lui-même.', 'The agent finds a member with part of an email, then adjusts the listing alone.')}>
      <Carte titre={t('Recherche', 'Search')}>
        <Champ nom="Email">alice.d</Champ>
        <div className="puces"><Puce ton="ok">{t('Abonnés', 'Subscribers')}</Puce><Puce>{t('Essai gratuit', 'Free trial')}</Puce><Puce>{t('Expirés', 'Expired')}</Puce></div>
        <div className="c-ligne"><span><b>Alice D.</b><small>alice.d@exemple.fr</small></span><Puce ton="ok">{t('actif', 'active')}</Puce></div>
        <div className="c-ligne"><span><b>Alice Durand</b><small>alice.durand@exemple.fr</small></span><Puce>{t('essai', 'trial')}</Puce></div>
      </Carte>
      <Carte titre={t('Appartement à Nantes', 'Flat in Nantes')}>
        <Champ nom={t('Valeur par nuit', 'Value per night')}><div className="curseur"><i /><b>140 pts</b></div></Champ>
        <div className="vignettes"><i>1</i><i>2</i><i>3</i><i>4</i></div>
        <div className="jauge"><i style={{ flex: 72 }} /><i className="c" style={{ flex: 28 }} /></div>
        <div className="c-note alerte">{t('Complète à 72 % : mise en ligne possible à partir de 80 %.', '72% complete: can be published from 80%.')}</div>
      </Carte>
    </Ecran>
  )
}

// Ce que les agents demandaient en 2025, et où ça se fait maintenant.
export function Avant({ lang = 'fr' }) {
  const t = tr(lang), o = t('dans l’outil', 'in the tool'), e = t('en partie', 'partly')
  const L = [[t('Corriger une position sur la carte', 'Fix a position on the map'), o, 'ok'], [t('Annuler un échange', 'Cancel an exchange'), o, 'ok'], [t('Modifier un échange', 'Edit an exchange'), e, 'att'], [t('Rejoindre un club', 'Join a club'), o, 'ok'], [t('Corriger un parrainage', 'Fix a referral'), o, 'ok'], [t('Débloquer une conversation', 'Unblock a conversation'), t('encore manuel', 'still manual'), 'non']]
  return (
    <Ecran lang={lang} schema caption={t('Ces demandes passaient par un développeur en 2025. Voici où elles se règlent aujourd’hui.', 'These requests went through a developer in 2025. This is where they are handled today.')}>
      <div className="carte large">{L.map(([n, x, c]) => <div className="c-ligne" key={n}><span>{n}</span><Puce ton={c}>{x}</Puce></div>)}</div>
    </Ecran>
  )
}

/* ── Paiements ────────────────────────────────────────────────────────── */
export function Remboursement({ lang = 'fr' }) {
  const t = tr(lang), eur = (v) => t(`${v},00 €`, `€${v}.00`)
  return (
    <Ecran lang={lang} caption={t('L’agent demande, un responsable valide.', 'The agent requests, a lead approves.')}>
      <Carte titre={t('Demander un remboursement', 'Request a refund')} sous="Julia M.">
        <div className="c-note ok">{t('Éligible : abonnement actif, payé il y a 3 jours', 'Eligible: active subscription, paid 3 days ago')}</div>
        <div className="c-deux"><Champ nom={t('Montant', 'Amount')}>{eur(175)}</Champ><Champ nom="Ticket">#1058</Champ></div>
        <Champ nom={t('Motif', 'Reason')}>{t('Rétractation, moins de 14 jours', 'Withdrawal, under 14 days')}</Champ>
        <Boutons non={t('Annuler', 'Cancel')} oui={t('Envoyer', 'Send')} />
      </Carte>
      <Carte titre={t('À valider', 'To approve')}>
        {[['Julia M.', 175, t('Rétractation', 'Withdrawal')], ['Simon R.', 215, t('Rétractation', 'Withdrawal')], ['Céline D.', 160, t('Fraude', 'Fraud')], ['Thomas V.', 87, t('Geste commercial', 'Goodwill')]].map(([n, m, r]) => (
          <div className="c-ligne" key={n}><span><b>{n}</b><small>{r}</small></span><span className="c-fin">{eur(m)} <Puce ton="ok">{t('Valider', 'Approve')}</Puce></span></div>
        ))}
      </Carte>
    </Ecran>
  )
}
export function Caution({ lang = 'fr' }) {
  const t = tr(lang), m = t('250,00 €', '€250.00')
  return (
    <Ecran lang={lang} caption={t('La carte refuse, l’agent relance sur un autre moyen de paiement, et les deux tentatives restent.', 'The card is declined, the agent retries on another payment method, and both attempts stay.')}>
      <Carte titre={t('Capturer la caution', 'Capture the deposit')} sous={t('Dégât accidentel, 2e tentative', 'Accidental damage, attempt 2')}>
        <div className="c-note alerte">{t('Visa •••• 4242 : fonds insuffisants', 'Visa •••• 4242: insufficient funds')}</div>
        <div className="c-choix">PayPal</div>
        <Boutons non={t('Fermer', 'Close')} oui={t(`Relancer ${m}`, `Retry ${m}`)} />
      </Carte>
      <Carte titre={t('Historique', 'History')}>
        <div className="c-ligne"><span><b>PayPal</b><small>14:32</small></span><span className="c-fin">{m} <Puce ton="ok">{t('Réussi', 'Succeeded')}</Puce></span></div>
        <div className="c-ligne"><span><b>Visa •••• 4242</b><small>14:29</small></span><span className="c-fin">{m} <Puce ton="non">{t('Refusé', 'Declined')}</Puce></span></div>
      </Carte>
    </Ecran>
  )
}

/* ── Relogement ───────────────────────────────────────────────────────── */
export function ParcoursAgent({ lang = 'fr' }) {
  const t = tr(lang)
  const S = [[0, t('Lit le ticket', 'Reads the ticket')], [1, t('Ouvre la fiche du membre', 'Opens the member’s record')], [2, t('Se connecte à son compte', 'Logs into their account')], [2, t('Cherche et écrit aux hôtes', 'Searches and writes to hosts')], [1, t('Ajuste les points', 'Adjusts the points')], [0, t('Répond au membre', 'Replies to the member')], [2, t('Revient voir les réponses', 'Comes back for replies')], [0, t('Relance, puis clôt', 'Follows up, then closes')]]
  return (
    <Ecran lang={lang} schema caption={t('Parcours type d’un agent pour un seul cas. En médiane, 8 allers-retours entre les outils.', 'An agent’s typical path for a single case. The median is 8 switches between tools.')}>
      <div className="carte couloirs">
        <div className="tete"><span>Zendesk</span><span>Back-office</span><span>{t('Compte du membre', 'Member’s account')}</span><span /></div>
        {S.map(([c, l], i) => <div key={i}>{[0, 1, 2].map((k) => <i key={k} className={k === c ? `pt p${k}` : ''} />)}<span>{l}</span></div>)}
      </div>
    </Ecran>
  )
}
export function TriHotes({ lang = 'fr' }) {
  const t = tr(lang)
  const ordre = [t('Disponibilité', 'Availability'), t('Distance', 'Distance'), t('Dernière connexion', 'Last login'), t('Échanges faits', 'Exchanges done')]
  return (
    <Ecran lang={lang} caption={t('L’agent choisit les critères et leur ordre, puis contacte jusqu’à 50 hôtes à la fois.', 'The agent picks the criteria and their order, then contacts up to 50 hosts at once.')}>
      <Carte className="large">
        <div className="puces">{ordre.map((o, i) => <Puce key={o} ton="ok">{i + 1}. {o}</Puce>)}<Puce>{t('Capacité', 'Capacity')}</Puce></div>
        {[['Villa Sofia', 41, t('vue aujourd’hui', 'seen today'), 11], ['Casa Miguel', 47, t('vue hier', 'seen yesterday'), 11], ['Quinta Alta', 49, t('vue il y a 9 jours', 'seen 9 days ago'), 8]].map(([n, km, vu, nuits], i) => (
          <div className="c-ligne hote" key={n}><span><b>{n}</b><small>{km} km, {vu}</small></span>
            <span className="nuits">{Array.from({ length: 11 }, (_, k) => <i key={k} className={k < nuits ? 'libre' : ''} />)}</span>
            <Puce ton={i < 2 ? 'ok' : ''}>{nuits}/11 {t('nuits', 'nights')}</Puce></div>
        ))}
        <Boutons non={t('2 hôtes choisis', '2 hosts selected')} oui={t('Contacter', 'Contact')} />
      </Carte>
    </Ecran>
  )
}
export function MessageHote({ lang = 'fr' }) {
  const t = tr(lang)
  return (
    <Ecran lang={lang} caption={t('Avant, l’agent écrivait depuis le compte de Jules. Après, HomeExchange signe.', 'Before, the agent wrote from Jules’s account. After, HomeExchange signs.')}>
      <Carte sous={t('Avant', 'Before')} titre={t('De : Jules', 'From: Jules')}><div className="bulle">{t('Bonjour Maria, je vous écris de la part de Jules, dont l’hôte a annulé…', 'Hello Maria, I’m writing on behalf of Jules, whose host cancelled…')}</div></Carte>
      <Carte sous={t('Après', 'After')} titre={t('De : HomeExchange', 'From: HomeExchange')}><div className="bulle ok">{t('Bonjour Maria, Jules avait un échange près de chez vous et son hôte a annulé. Pourriez-vous l’accueillir ?', 'Hello Maria, Jules had an exchange near you and his host cancelled. Could you welcome him?')}</div></Carte>
    </Ecran>
  )
}

/* ── Accès, clubs, litiges, outils ────────────────────────────────────── */
export function Journal({ lang = 'fr' }) {
  const t = tr(lang)
  const L = [['11:42', 'Nora B.', t('Rôle', 'Role'), 'Admin', t('Équipe', 'Team')], ['10:05', 'Léo T.', t('Remboursements', 'Refunds'), '—', t('autorisé', 'allowed')], ['09:12', 'Iris K.', t('Accès', 'Access'), t('actif', 'active'), t('coupé', 'revoked')]]
  return (
    <Ecran lang={lang} caption={t('Une ligne par champ modifié, avec l’ancienne valeur et la nouvelle.', 'One line per changed field, with the old value and the new one.')}>
      <Carte className="large">
        {L.map(([h, n, c, a, b]) => <div className="c-ligne" key={h}><span><b>{n}</b><small>{h}, {c}</small></span><span className="c-fin"><Puce ton="non">{a}</Puce><span>→</span><Puce ton="ok">{b}</Puce></span></div>)}
      </Carte>
    </Ecran>
  )
}
export function Capacites({ lang = 'fr' }) {
  const t = tr(lang)
  const L = [[t('Lire un compte membre', 'Read a member’s account'), true, t('par le rôle', 'from the role')], [t('Modifier des points', 'Change points'), true, t('ajouté à la main', 'added by hand')], [t('Fermer un compte', 'Close an account'), false, ''], [t('Valider un remboursement', 'Approve a refund'), false, '']]
  return (
    <Ecran lang={lang} caption={t('Un rôle donne un socle de droits. Chaque droit se règle ensuite un par un.', 'A role gives a base of rights. Each right can then be set one by one.')}>
      <Carte titre="Nora B." sous={t('Rôle : freelance', 'Role: freelancer')} className="large">
        {L.map(([n, on, s]) => <div className="c-ligne" key={n}><span>{n}<small>{s}</small></span><span className={on ? 'inter on' : 'inter'} /></div>)}
      </Carte>
    </Ecran>
  )
}
export function Club({ lang = 'fr' }) {
  const t = tr(lang)
  return (
    <Ecran lang={lang} caption={t('Le marketing règle qui peut rejoindre un club, et ajoute des membres en masse.', 'Marketing sets who can join a club, and adds members in bulk.')}>
      <Carte titre={t('Club : Les Coureurs', 'Club: The Runners')}>
        <div className="c-deux"><Champ nom="Type">Club</Champ><Champ nom={t('Points offerts', 'Bonus points')}>100</Champ></div>
        <Champ nom={t('Domaines autorisés', 'Allowed domains')}><Puce>coureurs.example</Puce></Champ>
        <Champ nom={t('Langues', 'Languages')}>11</Champ>
      </Carte>
      <Carte titre={t('Membres', 'Members')}>
        <Champ nom={t('Ajouter par identifiant', 'Add by ID')}>1001, 1002, 1003</Champ>
        {['Alice D.', 'Marco R.', 'Léa P.'].map((n) => <div className="c-ligne" key={n}><span>{n}</span><Puce>{t('retirer', 'remove')}</Puce></div>)}
      </Carte>
    </Ecran>
  )
}
export function AnnulerEchange({ lang = 'fr' }) {
  const t = tr(lang)
  return (
    <Ecran lang={lang} caption={t('L’hôte annule, et le dossier de litige se crée avec son ticket.', 'The host cancels, and the dispute case is created with its ticket.')}>
      <Carte titre={t('Annuler l’échange de Maria ?', 'Cancel Maria’s exchange?')} sous={t('Maria ⇄ Jules, 12 au 17 décembre', 'Maria ⇄ Jules, 12 to 17 December')}>
        <div className="c-choix">{t('Rendre les points à Jules', 'Return the points to Jules')}</div>
        <div className="c-note ok">{t('Un dossier sera créé dans le Resolution Center.', 'A case will be created in the Resolution Center.')}</div>
        <Boutons non={t('Retour', 'Go back')} oui={t('Annuler l’échange', 'Cancel the exchange')} />
      </Carte>
      <Carte titre={t('Dossier ouvert', 'Case opened')}>
        <div className="etapes">
          {[[t('Dossier créé', 'Case created'), 1], [t('Ticket Zendesk rattaché', 'Zendesk ticket linked'), 1], [t('Compensation décidée', 'Compensation decided'), 0], [t('Virement envoyé', 'Payout sent'), 0]].map(([l, d]) => <span key={l} className={d ? 'fait' : ''}>{l}</span>)}
        </div>
      </Carte>
    </Ecran>
  )
}
export function Terminal({ lang = 'fr' }) {
  const t = tr(lang)
  const L = [t('hôte créé, avec sa maison', 'host created, with a home'), t('invité créé, avec sa maison', 'guest created, with a home'), t('abonnements activés', 'subscriptions active'), t('demande d’échange envoyée', 'exchange request sent'), t('conversation visible des deux côtés', 'conversation visible on both sides'), t('échange annulé', 'exchange cancelled')]
  return (
    <Ecran lang={lang} schema caption={t('Je décris le scénario, Claude appelle l’outil et vérifie chaque étape.', 'I describe the scenario, Claude calls the tool and checks each step.')}>
      <div className="carte large term">
        <div className="dem">{t('Crée un hôte et un invité abonnés, fais une demande d’échange, vérifie-la des deux côtés, puis annule-la.', 'Create a subscribed host and guest, send an exchange request, check it on both sides, then cancel it.')}</div>
        {L.map((l) => <div key={l}><b>PASS</b> {l}</div>)}
      </div>
    </Ecran>
  )
}
