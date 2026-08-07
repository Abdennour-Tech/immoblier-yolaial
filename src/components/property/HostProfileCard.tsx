import { ShieldCheck, MessageCircle, Clock, CalendarDays } from "lucide-react"
import type { Agent } from "@/data/mockData"
import { Button } from "@/components/ui/button"

interface HostProfileCardProps {
  agent: Agent
}

export function HostProfileCard({ agent }: HostProfileCardProps) {
  return (
    <div className="py-8 border-b border-border">
      <div className="flex items-start gap-4 mb-6">
        <div className="relative">
          <img
            src={agent.image}
            alt={agent.name}
            className="w-16 h-16 rounded-full object-cover border border-border"
          />
          {agent.isSuperhost && (
            <div className="absolute -bottom-1 -right-1 bg-primary text-primary-foreground p-1 rounded-full border-2 border-white shadow-sm" title="Agent Certifié">
              <ShieldCheck className="w-4 h-4" />
            </div>
          )}
        </div>
        <div>
          <h3 className="text-xl font-serif font-semibold text-slate-900">
            Hôte : {agent.name}
          </h3>
          <p className="text-muted-foreground text-sm flex items-center gap-1 mt-1">
            <span className="font-medium text-slate-700">{agent.role}</span>
            {agent.joinedDate && (
              <>
                <span className="mx-1">·</span>
                Membre depuis {agent.joinedDate}
              </>
            )}
          </p>
        </div>
      </div>

      {/* Stats row */}
      <div className="flex flex-wrap gap-x-8 gap-y-4 mb-6">
        {agent.responseRate && (
          <div className="flex items-center gap-2">
            <MessageCircle className="w-5 h-5 text-slate-400" />
            <div>
              <p className="text-xs text-muted-foreground">Taux de réponse</p>
              <p className="text-sm font-semibold text-slate-900">{agent.responseRate}%</p>
            </div>
          </div>
        )}
        {agent.responseTime && (
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-slate-400" />
            <div>
              <p className="text-xs text-muted-foreground">Délai de réponse</p>
              <p className="text-sm font-semibold text-slate-900">{agent.responseTime}</p>
            </div>
          </div>
        )}
        {agent.isSuperhost && (
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-primary" />
            <div>
              <p className="text-xs text-muted-foreground">Statut</p>
              <p className="text-sm font-semibold text-slate-900">Agent Certifié</p>
            </div>
          </div>
        )}
      </div>

      <div className="text-slate-600 text-sm mb-6 max-w-2xl">
        <p>
          {agent.name} est un professionnel de l'immobilier spécialisé dans les biens de prestige.
          Il/Elle s'engage à vous offrir une expérience transparente, sécurisée et sur-mesure pour votre projet immobilier.
        </p>
      </div>

      <a href={`mailto:${agent.email}`}>
        <Button variant="outline" className="border-slate-900 text-slate-900 hover:bg-slate-50 font-semibold px-6">
          Contacter l'hôte
        </Button>
      </a>
    </div>
  )
}
