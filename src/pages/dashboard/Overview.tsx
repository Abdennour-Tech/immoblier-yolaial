import { useState } from "react"
import { motion } from "framer-motion"
import { properties, financialData, initialClientRequests } from "@/data/mockData"
import { Home, TrendingUp, Eye, MessageSquare, ArrowRight, Activity, Calendar as CalendarIcon, Clock, CheckCircle } from "lucide-react"
import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const stats = [
  { label: "Propriétés actives", value: properties.length, icon: Home, color: "bg-blue-50 text-blue-600" },
  { label: "Biens à vendre", value: properties.filter(p => p.type === "A Vendre").length, icon: TrendingUp, color: "bg-emerald-50 text-emerald-600" },
  { label: "Biens à louer", value: properties.filter(p => p.type === "A Louer").length, icon: Eye, color: "bg-amber-50 text-amber-600" },
  { label: "Demandes en attente", value: initialClientRequests.filter(r => r.status === "En attente").length, icon: MessageSquare, color: "bg-purple-50 text-purple-600" },
]

const recentProperties = properties.slice(0, 3)
const recentRequests = initialClientRequests.slice(0, 3)

export function DashboardOverview() {
  const [period, setPeriod] = useState<"daily" | "weekly" | "monthly">("monthly")

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("fr-MA", { maximumFractionDigits: 0 }).format(price) + " DH"

  const chartData = financialData[period]

  const totalRevenus = chartData.reduce((acc, curr) => acc + curr.revenus, 0)
  const totalTransactions = chartData.reduce((acc, curr) => acc + curr.transactions, 0)
  const averageRevenus = Math.round(totalRevenus / chartData.length)

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-serif text-slate-900">Tableau de bord</h1>
        <p className="text-muted-foreground text-sm mt-1">Vue d'ensemble de votre activité.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="bg-white rounded-xl border border-border p-5 shadow-sm"
          >
            <div className={`w-10 h-10 rounded-lg ${stat.color} flex items-center justify-center mb-4`}>
              <stat.icon className="w-5 h-5" />
            </div>
            <p className="text-3xl font-serif font-semibold text-slate-900">{stat.value}</p>
            <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Revenues & Performance Section */}
      <div className="bg-white rounded-xl border border-border shadow-sm p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="font-serif text-slate-900 text-lg flex items-center gap-2">
              <Activity className="w-5 h-5 text-primary" />
              Revenus & Performance
            </h2>
            <p className="text-sm text-muted-foreground mt-1">Évolution des transactions sur la période</p>
          </div>
          <div className="flex bg-slate-100 p-1 rounded-lg">
            <button
              onClick={() => setPeriod("daily")}
              className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${period === "daily" ? "bg-white text-slate-900 shadow-sm" : "text-slate-600 hover:text-slate-900"}`}
            >
              Jour
            </button>
            <button
              onClick={() => setPeriod("weekly")}
              className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${period === "weekly" ? "bg-white text-slate-900 shadow-sm" : "text-slate-600 hover:text-slate-900"}`}
            >
              Semaine
            </button>
            <button
              onClick={() => setPeriod("monthly")}
              className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${period === "monthly" ? "bg-white text-slate-900 shadow-sm" : "text-slate-600 hover:text-slate-900"}`}
            >
              Mois
            </button>
          </div>
        </div>

        {/* Chart KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
            <p className="text-sm text-muted-foreground">Total Revenus</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">{formatPrice(totalRevenus)}</p>
          </div>
          <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
            <p className="text-sm text-muted-foreground">Total Transactions</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">{totalTransactions}</p>
          </div>
          <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
            <p className="text-sm text-muted-foreground">Moyenne par période</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">{formatPrice(averageRevenus)}</p>
          </div>
        </div>

        {/* Recharts Graphic */}
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#64748b" }} dy={10} />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: "#64748b" }}
                tickFormatter={(value) => value >= 1000 ? `${value / 1000}k` : value}
              />
              <Tooltip
                cursor={{ fill: '#f8fafc' }}
                contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                formatter={(value: number) => [formatPrice(value), "Revenus"]}
                labelStyle={{ fontWeight: 'bold', color: '#0f172a', marginBottom: '4px' }}
              />
              <Bar dataKey="revenus" fill="#0f172a" radius={[4, 4, 0, 0]} maxBarSize={50} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent properties */}
        <div className="bg-white rounded-xl border border-border shadow-sm overflow-hidden flex flex-col">
          <div className="flex items-center justify-between p-5 border-b border-border">
            <h2 className="font-serif text-slate-900 text-lg">Derniers biens</h2>
            <Link to="/dashboard/properties">
              <Button variant="ghost" size="sm" className="gap-1 text-muted-foreground">
                Voir tout <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
          <div className="divide-y divide-border flex-1">
            {recentProperties.map((prop) => (
              <div key={prop.id} className="flex items-center gap-4 p-4 hover:bg-slate-50 transition-colors">
                <img src={prop.images[0]} alt={prop.title} className="w-14 h-10 rounded-lg object-cover flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-slate-800 truncate text-sm">{prop.title}</p>
                  <p className="text-xs text-muted-foreground">{prop.city} · {prop.category}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-sm font-semibold text-slate-900">{formatPrice(prop.price)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent requests */}
        <div className="bg-white rounded-xl border border-border shadow-sm overflow-hidden flex flex-col">
          <div className="flex items-center justify-between p-5 border-b border-border">
            <h2 className="font-serif text-slate-900 text-lg">Dernières demandes</h2>
            <Link to="/dashboard/requests">
              <Button variant="ghost" size="sm" className="gap-1 text-muted-foreground">
                Voir tout <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
          <div className="divide-y divide-border flex-1">
            {recentRequests.map((req) => (
              <div key={req.id} className="p-4 hover:bg-slate-50 transition-colors">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-slate-900 text-sm">{req.clientName}</span>
                    <span className="text-xs text-muted-foreground">• {new Date(req.date).toLocaleDateString('fr-FR')}</span>
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded-full flex items-center gap-1 ${req.status === "En attente" ? "bg-amber-100 text-amber-700" : "bg-emerald-100 text-emerald-700"
                    }`}>
                    {req.status === "En attente" ? <Clock className="w-3 h-3" /> : <CheckCircle className="w-3 h-3" />}
                    {req.status}
                  </span>
                </div>
                <p className="text-sm text-slate-600 line-clamp-1">{req.message}</p>
                <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1">
                  <Home className="w-3 h-3" /> {req.propertyTitle}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
