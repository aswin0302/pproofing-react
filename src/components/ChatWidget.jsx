import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { buildWhatsAppUrl, generalEnquiryMessage, getProductEnquiryMessage } from '../data/contact'
import { products } from '../data/products'
import './ChatWidget.css'

const SEEN_KEY = 'pp-chat-welcome-seen'
const NOTICE_DELAY_MS = 4000

// Quick replies come from the existing product data, plus a general enquiry.
const OPTIONS = [
  ...products.map(({ slug, name }) => ({ id: slug, label: name, message: getProductEnquiryMessage(name) })),
  { id: 'general', label: 'General Enquiry', message: generalEnquiryMessage },
]

const hasSeenNotice = () => {
  try {
    return sessionStorage.getItem(SEEN_KEY) === '1'
  } catch {
    return true // storage blocked: skip the pop-up rather than repeat it
  }
}

const markNoticeSeen = () => {
  try {
    sessionStorage.setItem(SEEN_KEY, '1')
  } catch {
    // ignore: storage unavailable
  }
}

function WhatsAppIcon({ size = 30 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.3-.15-1.263-.465-2.403-1.485-.888-.795-1.484-1.77-1.66-2.07-.174-.3-.019-.465.13-.615.136-.135.301-.345.451-.523.146-.181.194-.301.297-.496.1-.21.049-.375-.025-.524-.075-.15-.672-1.62-.922-2.206-.24-.584-.487-.51-.672-.51-.172-.015-.371-.015-.571-.015-.2 0-.523.074-.797.359-.273.3-1.045 1.02-1.045 2.475s1.07 2.865 1.219 3.075c.149.18 2.095 3.195 5.076 4.483.709.3 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.123-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"
      />
    </svg>
  )
}

/**
 * Global floating WhatsApp chat widget (rendered once, by Layout).
 *
 * It is a guided launcher, not a live chat: choosing an option prepares a
 * prefilled message, and nothing reaches WhatsApp until the visitor clicks
 * "Continue to WhatsApp", which opens the click-to-chat link in a new tab.
 */
function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [notice, setNotice] = useState(false)
  const [selected, setSelected] = useState(null)
  const launcherRef = useRef(null)
  const panelRef = useRef(null)

  // One-time welcome notification per browser session
  useEffect(() => {
    if (hasSeenNotice()) return undefined
    const timer = setTimeout(() => {
      markNoticeSeen()
      setNotice(true)
    }, NOTICE_DELAY_MS)
    return () => clearTimeout(timer)
  }, [])

  const close = useCallback(() => {
    setOpen(false)
    launcherRef.current?.focus()
  }, [])

  // Escape closes the panel
  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') close()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, close])

  // Move focus into the panel when it opens
  useEffect(() => {
    if (open) panelRef.current?.focus()
  }, [open])

  const toggle = () => {
    setNotice(false)
    if (open) close()
    else setOpen(true)
  }

  const choice = OPTIONS.find((option) => option.id === selected)

  return (
    <MotionConfig reducedMotion="user">
      <div className="chat">
        <AnimatePresence>
          {open && (
            <motion.div
              key="panel"
              id="chat-panel"
              ref={panelRef}
              className="chat__panel"
              role="dialog"
              aria-labelledby="chat-title"
              tabIndex={-1}
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
            >
              <header className="chat__header">
                <span className="chat__avatar" aria-hidden="true">
                  <WhatsAppIcon size={22} />
                </span>
                <div className="chat__heading">
                  <h2 id="chat-title" className="chat__name">
                    P&amp;P Roofing
                  </h2>
                  <p className="chat__status">We&rsquo;re here to help</p>
                </div>
                <button type="button" className="chat__close" onClick={close} aria-label="Close chat">
                  <X size={20} aria-hidden="true" />
                </button>
              </header>

              <div className="chat__body" role="log" aria-live="polite" aria-label="Chat messages">
                <div className="chat__bubble chat__bubble--bot">
                  <p>Welcome to P&amp;P Roofing! 👋</p>
                  <p>How can we help you today?</p>
                  <span className="chat__time">Just now</span>
                </div>

                {choice ? (
                  <>
                    <div className="chat__bubble chat__bubble--user">
                      <p>{choice.label}</p>
                      <span className="chat__time">Just now</span>
                    </div>
                    <div className="chat__bubble chat__bubble--bot">
                      <p>Thanks! Your message is ready. Continue to WhatsApp to send it to our team.</p>
                      <span className="chat__time">Just now</span>
                    </div>
                  </>
                ) : (
                  <ul className="chat__options" role="list" aria-label="Choose a topic">
                    {OPTIONS.map((option) => (
                      <li key={option.id}>
                        <button type="button" className="chat__option" onClick={() => setSelected(option.id)}>
                          {option.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {choice && (
                <footer className="chat__footer">
                  <a
                    className="btn btn--primary chat__continue"
                    href={buildWhatsAppUrl(choice.message)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Continue to WhatsApp<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                  <button type="button" className="chat__back" onClick={() => setSelected(null)}>
                    Choose a different option
                  </button>
                </footer>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {notice && !open && (
            <motion.div
              key="notice"
              className="chat__notice"
              role="status"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
            >
              <button type="button" className="chat__notice-open" onClick={toggle}>
                <strong>Welcome to P&amp;P Roofing! 👋</strong>
                <span>Looking for roofing solutions? We&rsquo;re here to help.</span>
              </button>
              <button
                type="button"
                className="chat__notice-close"
                onClick={() => setNotice(false)}
                aria-label="Dismiss welcome message"
              >
                <X size={16} aria-hidden="true" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="button"
          ref={launcherRef}
          className={`chat__launcher${open ? '' : ' chat__launcher--pulse'}`}
          onClick={toggle}
          aria-expanded={open}
          aria-controls={open ? 'chat-panel' : undefined}
          aria-haspopup="dialog"
          aria-label={open ? 'Close chat' : 'Chat with P&P Roofing on WhatsApp'}
        >
          {open ? <X size={26} aria-hidden="true" /> : <WhatsAppIcon />}
        </button>
      </div>
    </MotionConfig>
  )
}

export default ChatWidget
