import { useState, useEffect } from "react"
import Sidebar from "../components/layout/Sidebar"
import Header from "../components/layout/Header"
import MobileSidebar from "../components/layout/MobileSidebar"
import { useSidebar } from "../hooks/useSidebar"
import { Plus, Trash2, Footprints, Waves, Zap, TrendingUp } from "lucide-react"

const activityTypes = ["Walk", "Fetch", "Swim", "Agility", "Run", "Other"]
const typeIcons = { Walk: Footprints, Swim: Waves, Fetch: Zap, Agility: TrendingUp, Run: TrendingUp }

const emptyForm = { date: "", type: "Walk", duration: "", distance: "", calories: "", notes: "" }

export default function ActivityLogs() {
  const { isOpen, toggle, close } = useSidebar()
  const [logs, setLogs] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    fetch("/api/logs")
      .then(r => r.json())
      .then(data => { setLogs(data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    const res = await fetch("/api/logs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, duration: Number(form.duration), distance: Number(form.distance), calories: Number(form.calories) }),
    })
    const newLog = await res.json()
    setLogs(prev => [newLog, ...prev])
    setForm(emptyForm)
    setShowForm(false)
    setSubmitting(false)
  }

  const handleDelete = async (id) => {
    await fetch(`/api/logs/${id}`, { method: "DELETE" })
    setLogs(prev => prev.filter(l => l.id !== id))
  }

  const totalCalories = logs.reduce((a, l) => a + (l.calories || 0), 0)
  const totalMinutes = logs.reduce((a, l) => a + (l.duration || 0), 0)
  const totalKm = logs.reduce((a, l) => a + (l.distance || 0), 0)

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />
      <MobileSidebar isOpen={isOpen} close={close} />
      <main className="flex-1 p-4 lg:p-6 space-y-6 overflow-x-hidden">
        <Header toggleSidebar={toggle} title="Activity Logs" subtitle="Track Buddy's daily exercise and movement." />

        {/* Summary Cards */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: "Total Sessions", value: logs.length },
            { label: "Total Distance", value: `${totalKm.toFixed(1)} km` },
            { label: "Calories Burned", value: `${totalCalories} kcal` },
          ].map(item => (
            <div key={item.label} className="bg-white p-4 rounded-xl shadow-sm text-center">
              <p className="text-2xl font-bold text-teal-700">{item.value}</p>
              <p className="text-xs text-gray-500 mt-1">{item.label}</p>
            </div>
          ))}
        </div>

        {/* Log Table Card */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="flex justify-between items-center p-5 border-b">
            <h2 className="font-semibold text-gray-900">All Logs</h2>
            <button
              onClick={() => setShowForm(!showForm)}
              className="flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white text-sm px-4 py-2 rounded-lg transition-colors"
            >
              <Plus size={16} /> Log Activity
            </button>
          </div>

          {/* Add Form */}
          {showForm && (
            <form onSubmit={handleSubmit} className="p-5 border-b bg-teal-50 grid grid-cols-2 md:grid-cols-3 gap-3">
              <input type="date" required value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} className="border rounded-lg px-3 py-2 text-sm col-span-1" />
              <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })} className="border rounded-lg px-3 py-2 text-sm">
                {activityTypes.map(t => <option key={t}>{t}</option>)}
              </select>
              <input type="number" placeholder="Duration (min)" required value={form.duration} onChange={e => setForm({ ...form, duration: e.target.value })} className="border rounded-lg px-3 py-2 text-sm" />
              <input type="number" step="0.1" placeholder="Distance (km)" value={form.distance} onChange={e => setForm({ ...form, distance: e.target.value })} className="border rounded-lg px-3 py-2 text-sm" />
              <input type="number" placeholder="Calories" value={form.calories} onChange={e => setForm({ ...form, calories: e.target.value })} className="border rounded-lg px-3 py-2 text-sm" />
              <input type="text" placeholder="Notes (optional)" value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} className="border rounded-lg px-3 py-2 text-sm" />
              <div className="col-span-2 md:col-span-3 flex gap-2">
                <button type="submit" disabled={submitting} className="bg-teal-600 text-white px-5 py-2 rounded-lg text-sm hover:bg-teal-700 transition-colors disabled:opacity-60">
                  {submitting ? "Saving..." : "Save"}
                </button>
                <button type="button" onClick={() => setShowForm(false)} className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm hover:bg-gray-300 transition-colors">Cancel</button>
              </div>
            </form>
          )}

          {loading ? (
            <div className="p-10 text-center text-gray-400">Loading...</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
                  <tr>
                    {["Date", "Type", "Duration", "Distance", "Calories", "Notes", ""].map(h => (
                      <th key={h} className="px-5 py-3 text-left font-medium">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {logs.map(log => {
                    const Icon = typeIcons[log.type] || TrendingUp
                    return (
                      <tr key={log.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-5 py-3 text-gray-600">{new Date(log.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</td>
                        <td className="px-5 py-3">
                          <span className="flex items-center gap-2 font-medium text-gray-800">
                            <Icon size={14} className="text-teal-500" /> {log.type}
                          </span>
                        </td>
                        <td className="px-5 py-3 text-gray-600">{log.duration} min</td>
                        <td className="px-5 py-3 text-gray-600">{log.distance} km</td>
                        <td className="px-5 py-3 text-gray-600">{log.calories} kcal</td>
                        <td className="px-5 py-3 text-gray-400 italic">{log.notes || "—"}</td>
                        <td className="px-5 py-3">
                          <button onClick={() => handleDelete(log.id)} className="text-gray-300 hover:text-red-400 transition-colors"><Trash2 size={16} /></button>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
              {logs.length === 0 && <div className="p-10 text-center text-gray-400">No activity logs yet. Add your first one!</div>}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
