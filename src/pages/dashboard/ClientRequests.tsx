import { useState } from "react"
import { initialClientRequests, type ClientRequest } from "@/data/mockData"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CheckCircle, Clock, Search, MessageSquare, Phone, X, Send } from "lucide-react"
import { Input } from "@/components/ui/input"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"

export function ClientRequests() {
  const [requests, setRequests] = useState<ClientRequest[]>(initialClientRequests)
  const [filter, setFilter] = useState<"Tous" | "En attente" | "Répondu">("Tous")
  const [search, setSearch] = useState("")
  const [selectedRequest, setSelectedRequest] = useState<ClientRequest | null>(null)
  const [replyText, setReplyText] = useState("")

  const pendingCount = requests.filter(r => r.status === "En attente").length

  const filteredRequests = requests.filter(req => {
    const matchesFilter = filter === "Tous" || req.status === filter
    const matchesSearch =
      req.clientName.toLowerCase().includes(search.toLowerCase()) ||
      req.propertyTitle.toLowerCase().includes(search.toLowerCase())
    return matchesFilter && matchesSearch
  })

  const handleReply = () => {
    if (!selectedRequest) return

    // Simulate sending reply
    setTimeout(() => {
      setRequests(prev => prev.map(r =>
        r.id === selectedRequest.id
          ? { ...r, status: "Répondu" }
          : r
      ))
      setSelectedRequest(null)
      setReplyText("")
    }, 500)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-serif text-slate-900">Demandes clients</h1>
          <p className="text-sm text-muted-foreground mt-1">Gérez les devis et demandes d'information.</p>
        </div>
        <div className="bg-amber-100 text-amber-800 px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium border border-amber-200">
          <Clock className="w-4 h-4" />
          <span>{pendingCount} demande{pendingCount > 1 ? "s" : ""} en attente</span>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="bg-white p-4 rounded-xl border border-border shadow-sm flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="flex bg-slate-100 p-1 rounded-lg w-full sm:w-auto">
          {["Tous", "En attente", "Répondu"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f as any)}
              className={`flex-1 sm:flex-none px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${filter === f ? "bg-white text-slate-900 shadow-sm" : "text-slate-600 hover:text-slate-900"}`}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Rechercher un client..."
            className="pl-9 h-10 w-full"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Requests List */}
      <div className="space-y-4">
        {filteredRequests.length === 0 ? (
          <div className="text-center py-12 text-slate-500 bg-white rounded-xl border border-border border-dashed">
            Aucune demande trouvée.
          </div>
        ) : (
          filteredRequests.map(req => (
            <div key={req.id} className="bg-white rounded-xl border border-border p-5 shadow-sm transition-all hover:shadow-md">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="flex-1 space-y-3">
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="font-semibold text-slate-900 text-lg">{req.clientName}</span>
                    <Badge variant="outline" className={`font-medium ${req.status === "En attente"
                        ? "bg-amber-50 text-amber-700 border-amber-200"
                        : "bg-emerald-50 text-emerald-700 border-emerald-200"
                      }`}>
                      {req.status === "En attente" ? <Clock className="w-3 h-3 mr-1" /> : <CheckCircle className="w-3 h-3 mr-1" />}
                      {req.status}
                    </Badge>
                    <Badge variant="secondary" className="bg-slate-100 text-slate-600">
                      {req.type}
                    </Badge>
                    <span className="text-xs text-muted-foreground ml-auto md:ml-0">{new Date(req.date).toLocaleString('fr-FR', { dateStyle: 'long', timeStyle: 'short' })}</span>
                  </div>

                  <div className="bg-slate-50 rounded-lg p-3 border border-slate-100">
                    <p className="text-sm font-medium text-slate-900 mb-1 flex items-center gap-2">
                      <MessageSquare className="w-4 h-4 text-primary" />
                      {req.propertyTitle}
                    </p>
                    <p className="text-sm text-slate-600 italic">"{req.message}"</p>
                  </div>

                  <div className="flex gap-4 text-sm text-slate-500 flex-wrap">
                    <a href={`mailto:${req.clientEmail}`} className="hover:text-primary transition-colors">
                      {req.clientEmail}
                    </a>
                    <span>•</span>
                    <a href={`tel:${req.clientPhone}`} className="hover:text-primary transition-colors">
                      {req.clientPhone}
                    </a>
                  </div>
                </div>

                <div className="flex gap-2 flex-shrink-0 pt-2 md:pt-0">
                  <a href={`tel:${req.clientPhone}`}>
                    <Button variant="outline" size="sm" className="gap-1.5 h-9">
                      <Phone className="w-4 h-4" /> Appeler
                    </Button>
                  </a>
                  {req.status === "En attente" && (
                    <Button
                      size="sm"
                      className="gap-1.5 h-9 bg-slate-900 text-white hover:bg-slate-800"
                      onClick={() => setSelectedRequest(req)}
                    >
                      <MessageSquare className="w-4 h-4" /> Répondre
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Reply Dialog */}
      <Dialog open={!!selectedRequest} onOpenChange={(open) => !open && setSelectedRequest(null)}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Répondre à {selectedRequest?.clientName}</DialogTitle>
            <DialogDescription>
              Demande pour : {selectedRequest?.propertyTitle}
            </DialogDescription>
          </DialogHeader>

          <div className="mt-4">
            <div className="bg-slate-50 p-3 rounded-md border border-slate-100 mb-4 text-sm text-slate-600 italic">
              "{selectedRequest?.message}"
            </div>

            <Textarea
              placeholder="Rédigez votre réponse ici..."
              className="min-h-[150px] resize-none"
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
            />
          </div>

          <DialogFooter className="mt-4">
            <Button variant="outline" onClick={() => setSelectedRequest(null)}>
              Annuler
            </Button>
            <Button onClick={handleReply} disabled={!replyText.trim()} className="gap-2">
              <Send className="w-4 h-4" />
              Envoyer la réponse
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
