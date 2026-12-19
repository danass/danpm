'use client'

// Une ligne du CV qui ouvre un panneau. Sur grand écran le panneau n'est pas
// modal : le CV se décale à gauche (doux.css, .edito:has(.tiroir[open])),
// reste lisible et défile, et une autre ligne remplace le contenu. Sous
// 1040 px il n'y a pas la place pour les deux : panneau modal, plein écran.
import { useEffect, useRef, useState } from 'react'

const COTE_A_COTE = '(min-width: 1040px)'

export default function CvDetail({ html, title, href, more, close, children }) {
  const ref = useRef(null)
  const [open, setOpen] = useState(false)

  function toggle() {
    const d = ref.current
    if (d.open) return d.close()
    const autre = document.querySelector('.tiroir[open]')
    autre?.close()
    // Pas de glissement quand on passe d'une ligne à l'autre.
    d.toggleAttribute('data-relais', Boolean(autre))
    setOpen(true)
    if (window.matchMedia(COTE_A_COTE).matches) d.show()
    else d.showModal()
  }

  // Le navigateur ne gère Échap que pour un dialog modal.
  useEffect(() => {
    if (!open) return
    const onKey = (e) => { if (e.key === 'Escape') ref.current?.close() }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <button type="button" className="cv-plus" aria-haspopup="dialog" aria-expanded={open} onClick={toggle}>
        <span dangerouslySetInnerHTML={{ __html: html }} />
      </button>
      <dialog ref={ref} className="tiroir" aria-label={title} onClose={() => setOpen(ref.current.open)}>
        {open ? (
          <div className="tiroir-in">
            <button type="button" className="tiroir-x" onClick={() => ref.current.close()} aria-label={close}>×</button>
            <h2>{title}</h2>
            {children}
            <a className="tiroir-lien" href={href}>{more}</a>
          </div>
        ) : null}
      </dialog>
    </>
  )
}
