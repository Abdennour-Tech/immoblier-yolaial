import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Send } from "lucide-react"

const initialMessages = [
  { id: 1, from: "Hamid Bouchikhi", avatar: "H", preview: "Bonjour, suis-je encore dans les délais...", time: "14:22", unread: true },
  { id: 2, from: "Sofia Martinez", avatar: "S", preview: "Merci pour votre réponse rapide.", time: "11:05", unread: true },
  { id: 3, from: "Khalil Ouattara", avatar: "K", preview: "Ok parfait, à samedi !", time: "Hier", unread: false },
  { id: 4, from: "Amina Lahlou", avatar: "A", preview: "Pouvez-vous m'envoyer le compromis ?", time: "Lun.", unread: false },
]

const chatHistory: Record<number, { from: string; text: string }[]> = {
  1: [
    { from: "client", text: "Bonjour, suis-je encore dans les délais pour la visite de demain ?" },
    { from: "agent", text: "Oui bien sûr ! Confirmée pour 14h." },
  ],
  2: [
    { from: "client", text: "Merci pour votre réponse rapide." },
    { from: "agent", text: "Avec plaisir. N'hésitez pas si vous avez d'autres questions." },
  ],
  3: [{ from: "client", text: "Ok parfait, à samedi !" }],
  4: [{ from: "client", text: "Pouvez-vous m'envoyer le compromis ?" }],
}

export function Messages() {
  const [selected, setSelected] = useState(1)
  const [input, setInput] = useState("")
  const [chats, setChats] = useState(chatHistory)

  const handleSend = () => {
    if (!input.trim()) return
    setChats(prev => ({
      ...prev,
      [selected]: [...(prev[selected] || []), { from: "agent", text: input }]
    }))
    setInput("")
  }

  const selectedMsg = initialMessages.find(m => m.id === selected)

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-serif text-slate-900">Messages</h1>
      <div className="bg-white rounded-xl border border-border shadow-sm overflow-hidden flex h-[600px]">
        {/* Sidebar */}
        <div className="w-72 border-r border-border flex flex-col flex-shrink-0">
          <div className="p-4 border-b border-border font-medium text-slate-800 text-sm">Conversations</div>
          <div className="flex-1 overflow-y-auto divide-y divide-border">
            {initialMessages.map(msg => (
              <button
                key={msg.id}
                onClick={() => setSelected(msg.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors ${selected === msg.id ? "bg-slate-100" : "hover:bg-slate-50"}`}
              >
                <div className="w-9 h-9 rounded-full bg-primary/20 text-primary font-semibold text-sm flex items-center justify-center flex-shrink-0">
                  {msg.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center">
                    <span className={`text-sm ${msg.unread ? "font-semibold text-slate-900" : "text-slate-700"}`}>{msg.from}</span>
                    <span className="text-xs text-muted-foreground">{msg.time}</span>
                  </div>
                  <p className="text-xs text-slate-500 truncate">{msg.preview}</p>
                </div>
                {msg.unread && <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />}
              </button>
            ))}
          </div>
        </div>

        {/* Chat */}
        <div className="flex-1 flex flex-col">
          <div className="px-6 py-4 border-b border-border font-medium text-slate-800">
            {selectedMsg?.from}
          </div>
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {(chats[selected] || []).map((msg, i) => (
              <div key={i} className={`flex ${msg.from === "agent" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[70%] px-4 py-2.5 rounded-2xl text-sm ${msg.from === "agent" ? "bg-slate-900 text-white rounded-br-sm" : "bg-slate-100 text-slate-800 rounded-bl-sm"}`}>
                  {msg.text}
                </div>
              </div>
            ))}
          </div>
          <div className="p-4 border-t border-border flex gap-3">
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && handleSend()}
              placeholder="Écrire un message..."
              className="flex-1 rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <Button onClick={handleSend} size="icon" className="bg-slate-900 hover:bg-slate-800 text-white">
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
