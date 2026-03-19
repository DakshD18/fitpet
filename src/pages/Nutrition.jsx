import { useState, useEffect } from "react"
import Sidebar from "../components/layout/Sidebar"
import Header from "../components/layout/Header"
import MobileSidebar from "../components/layout/MobileSidebar"
import { useSidebar } from "../hooks/useSidebar"
import { Plus, Trash2 } from "lucide-react"

const meals = ["Breakfast", "Lunch", "Dinner", "Snack"]
const emptyForm = { date: "", meal: "Breakfast", food: "", amount: "", calories: "", time: "" }

export default function Nutrition() {
  const { isOpen, toggle, close } = useSidebar()
  const [logs, setLogs] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    fetch("/api/nutrition")
      .then(r => r.json())
      .then(data => { setLogs(data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    const res = await fetch("/api/nutrition", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, calories: Number(form.calories) }),
    })
    const newLog = await res.json()
    setLogs(prev => [newLog, ...prev])
    setForm(emptyForm)
    setShowForm(false)
    setSubmitting(false)
  }

  const handleDelete = async (id) => {
    await fetch(`/api/nutrition/${id}`, { method: "DELETE" })
    setLogs(prev => prev.filter(l => l.id !== id))
  }

  const todayLogs = logs.filter(l => l.date === new Date().toISOString().split("T")[0])
  const todayCalories = todayLogs.reduce((a, l) => a + (l.calories || 0), 0)

  const mealColors = { Breakfast: "bg-amber-100 text-amber-700", Lunch: "bg-green-100 text-green-700", Dinner: "bg-blue-100 text-blue-700", Snack: "bg-purple-100 text-purple-700" }

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />
      <MobileSidebar isOpen={isOpen} close={close} />
      <main className="flex-1 p-4 lg:p-6 space-y-6 overflow-x-hidden">
        <Header toggleSidebar={toggle} title="Nutrition" subtitle="Monitor Buddy's daily food intake and calories." />

        {/* Summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Today's Calories", value: `${todayCalories} kcal` },
            { label: "Daily Goal", value: "1,150 kcal" },
            { label: "Today's Meals", value: todayLogs.length },
            { label: "Total Logs", value: logs.length },
          ].map(item => (
            <div key={item.label} className="bg-white p-4 rounded-xl shadow-sm text-center">
              <p className="text-xl font-bold text-teal-700">{item.value}</p>
              <p className="text-xs text-gray-500 mt-1">{item.label}</p>
            </div>
          ))}
        </div>

        {/* Calorie Progress Bar */}
        <div className="bg-white rounded-xl shadow-sm p-5">
          <div className="flex justify-between text-sm mb-2">
            <span className="font-medium text-gray-700">Daily Calorie Progress</span>
            <span className="text-gray-500">{todayCalories} / 1,150 kcal</span>
          </div>
          <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-3 bg-teal-500 rounded-full transition-all duration-500"
              style={{ width: `${Math.min((todayCalories / 1150) * 100, 100)}%` }}
            />
          </div>
        </div>

        {/* Logs Table */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="flex justify-between items-center p-5 border-b">
            <h2 className="font-semibold text-gray-900">Meal Logs</h2>
            <button
              onClick={() => setShowForm(!showForm)}
              className="flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white text-sm px-4 py-2 rounded-lg transition-colors"
            >
              <Plus size={16} /> Log Meal
            </button>
          </div>

          {showForm && (
            <form onSubmit={handleSubmit} className="p-5 border-b bg-teal-50 grid grid-cols-2 md:grid-cols-3 gap-3">
              <input type="date" required value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} className="border rounded-lg px-3 py-2 text-sm" />
              <select value={form.meal} onChange={e => setForm({ ...form, meal: e.target.value })} className="border rounded-lg px-3 py-2 text-sm">
                {meals.map(m => <option key={m}>{m}</option>)}
              </select>
              <input type="text" placeholder="Food name" required value={form.food} onChange={e => setForm({ ...form, food: e.target.value })} className="border rounded-lg px-3 py-2 text-sm" />
              <input type="text" placeholder="Amount (e.g. 1 cup)" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} className="border rounded-lg px-3 py-2 text-sm" />
              <input type="number" placeholder="Calories" value={form.calories} onChange={e => setForm({ ...form, calories: e.target.value })} className="border rounded-lg px-3 py-2 text-sm" />
              <input type="time" value={form.time} onChange={e => setForm({ ...form, time: e.target.value })} className="border rounded-lg px-3 py-2 text-sm" />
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
                    {["Date", "Meal", "Food", "Amount", "Calories", "Time", ""].map(h => (
                      <th key={h} className="px-5 py-3 text-left font-medium">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {logs.map(log => (
                    <tr key={log.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-5 py-3 text-gray-600">{new Date(log.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</td>
                      <td className="px-5 py-3">
                        <span className={`text-xs font-semibold px-2 py-1 rounded-full ${mealColors[log.meal] || "bg-gray-100 text-gray-600"}`}>{log.meal}</span>
                      </td>
                      <td className="px-5 py-3 font-medium text-gray-800">{log.food}</td>
                      <td className="px-5 py-3 text-gray-600">{log.amount}</td>
                      <td className="px-5 py-3 text-gray-600">{log.calories} kcal</td>
                      <td className="px-5 py-3 text-gray-400">{log.time}</td>
                      <td className="px-5 py-3">
                        <button onClick={() => handleDelete(log.id)} className="text-gray-300 hover:text-red-400 transition-colors"><Trash2 size={16} /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {logs.length === 0 && <div className="p-10 text-center text-gray-400">No nutrition logs yet.</div>}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
