import { useRef, type ReactNode } from 'react'

// A button that opens a dialog over the game, so that looking something up never loses your place.
export function Panel({ label, title, children }: { label: string; title: string; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  return (
    <>
      <button type="button" className="tab" onClick={() => ref.current?.showModal()}>
        {label}
      </button>
      <dialog
        ref={ref}
        aria-label={title}
        onClick={(event) => event.target === ref.current && ref.current.close()}
      >
        <div className="panel">
          <header>
            <h2>{title}</h2>
            <button type="button" className="tab" onClick={() => ref.current?.close()}>
              Close
            </button>
          </header>
          {children}
        </div>
      </dialog>
    </>
  )
}
