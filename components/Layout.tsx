import {useState, useEffect, useRef} from 'react'
import {type LayoutProps, isDev} from 'sanity'
import {Flex, Text, Button, Dialog, Box} from '@sanity/ui'

function reload() {
  window.location.reload()
}

const CHECK_INTERVAL = 30000

function getBundleHash(html?: string): string | null {
  const scripts = html
    ? new DOMParser().parseFromString(html, 'text/html').querySelectorAll('script[src]')
    : document.querySelectorAll('script[src]')

  for (const script of scripts) {
    const src = script.getAttribute('src')
    if (src?.includes('sanity-') && src.endsWith('.js')) {
      const match = src.match(/sanity-([a-zA-Z0-9_-]+)\.js/)
      if (match?.[1]) {
        return match[1]
      }
    }
  }

  return null
}

export const Layout = (props: LayoutProps) => {
  const [showDialog, setShowDialog] = useState(false)
  const initialHashRef = useRef<string | null>(null)
  const checkIntervalRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    if (isDev) {
      return
    }

    // Extract initial bundle hash on mount
    const initialHash = getBundleHash()
    initialHashRef.current = initialHash

    // Set up interval to check for new version every 30 seconds
    checkIntervalRef.current = setInterval(async () => {
      try {
        const response = await fetch(window.location.origin + window.location.pathname)
        const html = await response.text()
        const newHash = getBundleHash(html)

        if (newHash && initialHashRef.current && newHash !== initialHashRef.current) {
          setShowDialog(true)
        }
      } catch (error) {
        // Silently handle errors (network failures, etc.)
        console.error('Failed to check for new version:', error)
      }
    }, CHECK_INTERVAL)

    return () => {
      if (checkIntervalRef.current) {
        clearInterval(checkIntervalRef.current)
      }
    }
  }, [])

  return (
    <>
      {showDialog && (
        <Dialog
          header="New version available"
          id="dialog-example"
          animate
          onClose={() => {}}
          footer={
            <Flex width="full" gap={3} justify="flex-start" padding={4} align="center">
              <Button
                mode="default"
                padding={2}
                text="Reload"
                tone="primary"
                data-testid="confirm-button"
                onClick={reload}
              />
            </Flex>
          }
          zOffset={1000}
        >
          <Box padding={4}>
            <Text>A new version of the Studio is available. Please reload to update.</Text>
          </Box>
        </Dialog>
      )}
      {props.renderDefault({...props})}
    </>
  )
}
