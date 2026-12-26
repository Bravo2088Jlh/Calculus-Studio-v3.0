import { forwardRef, type ReactNode } from 'react'

export const PageContainer = forwardRef<HTMLDivElement, { children: ReactNode; className?: string; wide?: boolean }>(
  function PageContainer({ children, className = '', wide = false }, ref) {
    return (
      <div ref={ref} className={`mx-auto w-full ${wide ? 'max-w-[1440px]' : 'max-w-[1160px]'} px-4 py-5 sm:px-6 lg:px-8 lg:py-6 ${className}`}>
        {children}
      </div>
    )
  },
)