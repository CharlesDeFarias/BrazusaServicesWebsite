import type { JSX } from 'react'

export function CheckIcon(): JSX.Element {
  return (
    <svg viewBox="0 0 30 30" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M8 15.5l5 5 9.5-11" />
    </svg>
  )
}

export function MessageIcon(): JSX.Element {
  return (
    <svg viewBox="0 0 34 34" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 6h26v18H15l-7 6v-6H4z" />
    </svg>
  )
}

export function PlusIcon(): JSX.Element {
  return (
    <svg viewBox="0 0 34 34" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="square" aria-hidden="true">
      <path d="M6 17h22" />
      <path className="bh-plus" d="M17 6v22" />
    </svg>
  )
}

export function PlayIcon(): JSX.Element {
  return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4l13 8-13 8z" /></svg>
}

export function ListenIcon(): JSX.Element {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
      <path d="M4 10v4M8.5 6v12M13 9v6M17.5 4v16M21.5 10v4" />
    </svg>
  )
}

export function CloseIcon(): JSX.Element {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
      <path d="M5 5l14 14M19 5L5 19" />
    </svg>
  )
}
