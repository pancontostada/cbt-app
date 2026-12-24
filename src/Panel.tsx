import { useRef, type ReactNode } from 'react'

type Props = { id: string; title: string; icon: ReactNode; count: number; children: ReactNode }

// An icon that opens a dialog over the game, so that looking something up never loses your place.
export function Panel({ id, title, icon, count, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  return (
    <>
      <button
        id={id}
        type="button"
        className="tab icon-tab"
        aria-label={`${title}, ${count} so far`}
        title={title}
        onClick={() => ref.current?.showModal()}
      >
        {icon}
        {count > 0 && <span className="count">{count}</span>}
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
