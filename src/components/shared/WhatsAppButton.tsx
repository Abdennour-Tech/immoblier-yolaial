import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"

// ⚠️ Remplacez ce numéro par celui de l'agence (format international, sans + ni espaces)
const WHATSAPP_NUMBER = "212600000001"
const WHATSAPP_MESSAGE = encodeURIComponent(
  "Bonjour, je suis intéressé(e) par un bien sur L'Agence Premium. Pouvez-vous m'aider ?"
)
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`

export function WhatsAppButton() {
  const [showTooltip, setShowTooltip] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.5 }}
      className="fixed bottom-6 right-6 z-[9999] flex flex-col items-end gap-2"
    >
          {/* Tooltip */}
          <AnimatePresence>
            {showTooltip && (
              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="bg-white text-slate-800 text-sm font-medium px-3 py-2 rounded-xl shadow-lg border border-slate-100 whitespace-nowrap"
              >
                💬 Discutons sur WhatsApp !
                {/* Petite flèche */}
                <span className="absolute right-[-6px] top-1/2 -translate-y-1/2 border-4 border-transparent border-l-white" />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Bouton WhatsApp */}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Nous contacter sur WhatsApp"
            onMouseEnter={() => setShowTooltip(true)}
            onMouseLeave={() => setShowTooltip(false)}
            className="relative flex items-center justify-center w-14 h-14 rounded-full shadow-lg shadow-green-500/30 bg-[#25D366] hover:bg-[#20bd5a] active:scale-95 transition-all duration-200"
          >
            {/* Ping animé */}
            <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" />

            {/* Icône SVG WhatsApp officielle */}
            <svg
              viewBox="0 0 32 32"
              className="w-8 h-8 fill-white relative z-10"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M16.003 3C9.376 3 4 8.374 4 15.003c0 2.302.632 4.453 1.73 6.3L4 29l7.897-1.698A12.02 12.02 0 0 0 16.003 28C22.627 28 28 22.626 28 15.997 28 9.374 22.627 3 16.003 3zm0 21.904a9.95 9.95 0 0 1-5.072-1.384l-.363-.215-3.762.808.843-3.676-.237-.378A9.913 9.913 0 0 1 6.086 15c0-5.473 4.444-9.917 9.917-9.917 5.474 0 9.917 4.444 9.917 9.917 0 5.471-4.443 9.904-9.917 9.904zm5.424-7.418c-.297-.148-1.758-.867-2.03-.965-.273-.1-.471-.149-.67.149-.198.297-.768.964-.941 1.163-.173.198-.347.222-.645.074-.297-.148-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.457.13-.605.132-.132.297-.347.446-.52.149-.173.198-.297.297-.495.099-.198.05-.372-.025-.52-.074-.149-.67-1.613-.917-2.208-.242-.58-.487-.501-.67-.51l-.57-.01c-.198 0-.52.074-.792.372-.273.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.073.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.29.173-1.413-.074-.124-.272-.198-.57-.347z" />
            </svg>
          </a>
    </motion.div>
  )
}
