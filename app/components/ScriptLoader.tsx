import Script from 'next/script'
import { ReactNode } from 'react'

interface ScriptLoaderProps {
  children: ReactNode
}

const ScriptLoader = ({ children }: ScriptLoaderProps) => {
  return (
    <>
      {children}
      
      {/* Load non-critical scripts after page load */}
      <Script
        src="https://www.googletagmanager.com/gtag/js"
        strategy="afterInteractive"
      />
      
      {/* Load critical scripts before page load */}
      <Script
        id="critical-scripts"
        strategy="beforeInteractive"
      >
        {`
          // Add any critical initialization scripts here
          window.addEventListener('load', function() {
            // Defer non-critical operations
            setTimeout(() => {
              // Load heavy resources after page load
            }, 2000);
          });
        `}
      </Script>
    </>
  )
}

export default ScriptLoader 