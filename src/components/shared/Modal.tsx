import { type ReactNode, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X } from "lucide-react"

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title?: string
  children: ReactNode
  fullScreen?: boolean
}

export function Modal({ isOpen, onClose, title, children, fullScreen = false }: ModalProps) {
  // Prevent scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [isOpen])

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-[99999] bg-black/60 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <div className="fixed inset-0 z-[100000] flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              initial={fullScreen ? { opacity: 0, y: 20 } : { opacity: 0, scale: 0.95 }}
              animate={fullScreen ? { opacity: 1, y: 0 } : { opacity: 1, scale: 1 }}
              exit={fullScreen ? { opacity: 0, y: 20 } : { opacity: 0, scale: 0.95 }}
              transition={{ type: "spring", duration: 0.5, bounce: 0 }}
              className={`bg-white rounded-2xl shadow-2xl flex flex-col pointer-events-auto overflow-hidden ${
                fullScreen
                  ? "w-full h-full max-w-7xl max-h-[90vh]"
                  : "w-full max-w-2xl max-h-[85vh]"
              }`}
            >
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b border-border">
                {title ? (
                  <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
                ) : (
                  <div />
                )}
                <button
                  onClick={onClose}
                  className="p-2 rounded-full hover:bg-slate-100 transition-colors text-slate-500 hover:text-slate-900"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Body */}
              <div className="flex-1 overflow-y-auto p-6">{children}</div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  )
}
