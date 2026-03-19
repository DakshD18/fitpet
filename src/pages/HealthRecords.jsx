import { useState, useEffect } from "react"
import Sidebar from "../components/layout/Sidebar"
import Header from "../components/layout/Header"
import MobileSidebar from "../components/layout/MobileSidebar"
import { useSidebar } from "../hooks/useSidebar"
import { Plus, Trash2, CheckCircle, Clock, Syringe, Stethoscope } from "lucide-react"

const recordTypes = ["Vaccination", "Check-up", "Treatment", "Surgery", "Other"]
const emptyForm = { date: "", type: "Check-up", title: "", vet: "Dr. Emily Carter", notes: "", status: "Completed" }

const typeIcons = { Vaccination: Syringe, "Check-up": Stethoscope, Treatment: CheckCircle }

export default function HealthRecords() {
  const { isOpen, toggle, close } = useSidebar()
  const [records, setRecords] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [submitting, setSubmitting] = useState(false)
  const [filter, setFilter] = useState("All")

  useEffect(() => {
    fetch("/api/health")
      .then(r => r.json())
      .then(data => { setRecords(data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    const res = await fetch("/api/health", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    })
    const newRecord = await res.json()
    setRecords(prev => [newRecord, ...prev])
    setForm(emptyForm)
    setShowForm(false)
    setSubmitting(false)
  }

  const handleDelete = async (id) => {
    await fetch(`/api/health/${id}`, { method: "DELETE" })
    setRecords(prev => prev.filter(r => r.id !== id))
  }

  const upcoming = records.filter(r => r.status === "Upcoming")
  const completed = records.filter(r => r.status === "Completed")

  const filtered = filter === "All" ? records : records.filter(r => r.status === filter || r.type === filter)

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />
      <MobileSidebar isOpen={isOpen} close={close} />
      <main className="flex-1 p-4 lg:p-6 space-y-6 overflow-x-hidden">
        <Header toggleSidebar={toggle} title="Health Records" subtitle="Track Buddy's veterinary history and upcoming appointments." />

        {/* Summary */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: "Total Records", value: records.length, color: "text-teal-700" },
            { label: "Upcoming", value: upcoming.length, color: "text-amber-600" },
            { label: "Completed", value: completed.length, color: "text-green-600" },
          ].map(item => (
            <div key={item.label} className="bg-white p-4 rounded-xl shadow-sm text-center">
              <p className={`text-2xl font-bold ${item.color}`}>{item.value}</p>
              <p className="text-xs text-gray-500 mt-1">{item.label}</p>
            </div>
          ))}
        </div>

        {/* Upcoming Alerts */}
        {upcoming.length > 0 && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 space-y-3">
            <p className="font-semibold text-amber-800 flex items-center gap-2"><Clock size={16} /> Upcoming Appointments</p>
            {upcoming.map(r => (
              <div key={r.id} className="bg-white rounded-lg p-3 flex justify-between items-center">
                <div>
                  <p className="font-medium text-gray-800">{r.title}</p>
                  <p className="text-xs text-gray-500">{new Date(r.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })} • {r.vet}</p>
                </div>
                <span className="text-xs font-semibold bg-amber-100 text-amber-700 px-2 py-1 rounded-full">{r.type}</span>
              </div>
            ))}
          </div>
        )}

        {/* Records Table */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-5 border-b gap-3">
            <div className="flex items-center gap-2">
              <h2 className="font-semibold text-gray-900">All Records</h2>
              <div className="flex gap-1">
                {["All", "Completed", "Upcoming"].map(f => (
                  <button key={f} onClick={() => setFilter(f)} className={`text-xs px-3 py-1 rounded-full font-medium transition-colors ${filter === f ? "bg-teal-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>{f}</button>
                ))}
              </div>
            </div>
            <button
              onClick={() => setShowForm(!showForm)}
              className="flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white text-sm px-4 py-2 rounded-lg transition-colors"
            >
              <Plus size={16} /> Add Record
            </button>
          </div>

          {showForm && (
            <form onSubmit={handleSubmit} className="p-5 border-b bg-teal-50 grid grid-cols-2 md:grid-cols-3 gap-3">
              <input type="date" required value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} className="border rounded-lg px-3 py-2 text-sm" />
              <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })} className="border rounded-lg px-3 py-2 text-sm">
                {recordTypes.map(t => <option key={t}>{t}</option>)}
              </select>
              <input type="text" placeholder="Record title" required value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} className="border rounded-lg px-3 py-2 text-sm" />
              <input type="text" placeholder="Vet name" value={form.vet} onChange={e => setForm({ ...form, vet: e.target.value })} className="border rounded-lg px-3 py-2 text-sm" />
              <input type="text" placeholder="Notes" value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} className="border rounded-lg px-3 py-2 text-sm" />
              <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })} className="border rounded-lg px-3 py-2 text-sm">
                <option>Completed</option>
                <option>Upcoming</option>
              </select>
              <div className="col-span-2 md:col-span-3 flex gap-2">
                <button type="submit" disabled={submitting} className="bg-teal-600 text-white px-5 py-2 rounded-lg text-sm hover:bg-teal-700 disabled:opacity-60 transition-colors">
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
                    {["Date", "Type", "Title", "Vet", "Notes", "Status", ""].map(h => (
                      <th key={h} className="px-5 py-3 text-left font-medium">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filtered.map(record => {
                    const Icon = typeIcons[record.type] || CheckCircle
                    return (
                      <tr key={record.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-5 py-3 text-gray-600">{new Date(record.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</td>
                        <td className="px-5 py-3">
                          <span className="flex items-center gap-1.5 text-gray-700 font-medium"><Icon size={14} className="text-teal-500" /> {record.type}</span>
                        </td>
                        <td className="px-5 py-3 font-medium text-gray-900">{record.title}</td>
                        <td className="px-5 py-3 text-gray-600">{record.vet}</td>
                        <td className="px-5 py-3 text-gray-400 italic">{record.notes || "—"}</td>
                        <td className="px-5 py-3">
                          <span className={`text-xs font-semibold px-2 py-1 rounded-full ${record.status === "Completed" ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"}`}>
                            {record.status}
                          </span>
                        </td>
                        <td className="px-5 py-3">
                          <button onClick={() => handleDelete(record.id)} className="text-gray-300 hover:text-red-400 transition-colors"><Trash2 size={16} /></button>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
              {filtered.length === 0 && <div className="p-10 text-center text-gray-400">No records found.</div>}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
