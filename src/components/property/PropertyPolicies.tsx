import { Clock, Info, ShieldAlert } from "lucide-react"

interface PropertyPoliciesProps {
  policies?: {
    checkIn: string
    checkOut: string
    cancellation: string
    rules: string[]
    safety: string[]
  }
}

export function PropertyPolicies({ policies }: PropertyPoliciesProps) {
  if (!policies) return null

  return (
    <div className="py-8">
      <h2 className="text-2xl font-serif text-slate-900 mb-6">À savoir</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Rules */}
        <div>
          <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
            Règlement intérieur
          </h3>
          <ul className="space-y-3 text-slate-700 text-sm">
            <li className="flex items-start gap-3">
              <Clock className="w-5 h-5 shrink-0 text-slate-400" />
              <span>Arrivée : {policies.checkIn}</span>
            </li>
            <li className="flex items-start gap-3">
              <Clock className="w-5 h-5 shrink-0 text-slate-400" />
              <span>Départ : {policies.checkOut}</span>
            </li>
            {policies.rules.map((rule, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <Info className="w-5 h-5 shrink-0 text-slate-400" />
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Safety */}
        <div>
          <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
            Santé et sécurité
          </h3>
          <ul className="space-y-3 text-slate-700 text-sm">
            {policies.safety.map((item, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <ShieldAlert className="w-5 h-5 shrink-0 text-slate-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Cancellation */}
        <div>
          <h3 className="font-semibold text-slate-900 mb-4">
            Conditions d'annulation
          </h3>
          <p className="text-slate-700 text-sm leading-relaxed">
            {policies.cancellation}
          </p>
        </div>
      </div>
    </div>
  )
}
