import { Link, useNavigate } from 'react-router-dom'
import type { ReactNode } from 'react'
import { buttonStyles } from './Button'

export function BackLink({ fallback, children = '返回上一页', className = buttonStyles('secondary', 'sm') }:
  { fallback: string; children?: ReactNode; className?: string }) {
  const navigate = useNavigate()
  return (
    <Link to={fallback} replace className={className} onClick={event => {
      if (event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey &&
          Number(window.history.state?.idx) > 0) {
        event.preventDefault()
        navigate(-1)
      }
    }}>{children}</Link>
  )
}
