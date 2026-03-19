import { useState, useEffect } from "react"
import Sidebar from "../components/layout/Sidebar"
import Header from "../components/layout/Header"
import MobileSidebar from "../components/layout/MobileSidebar"
import { useSidebar } from "../hooks/useSidebar"
import { User, PawPrint, Bell, Shield, Save } from "lucide-react"

const fallbackPet = {
  name: "Buddy",
  breed: "Golden Retriever",
  age: 3,
  weight: 32,
  vet: "Dr. Emily Carter",
  nextVetVisit: "Oct 15, 2026",
  photo: "https://images.unsplash.com/photo-1552053831-71594a27632d",
}

export default function Settings() {
  const { isOpen, toggle, close } = useSidebar()
  const [pet, setPet] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saved, setSaved] = useState(false)
  const [ownerForm, setOwnerForm] = useState({ name: "Sarah Jenkins", email: "sarah@example.com", phone: "+1 (555) 234-5678" })
  const [notifs, setNotifs] = useState({ reminders: true, vetAlerts: true, weeklyReport: false, tips: true })

  useEffect(() => {
    fetch("/api/pet")
      .then(r => r.json())
      .then(data => { setPet(data); setLoading(false) })
      .catch(() => { setPet(fallbackPet); setLoading(false) })
  }, [])

  const handleSave = (e) => {
    e.preventDefault()
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  if (loading) return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />
      <main className="flex-1 flex items-center justify-center text-gray-400">Loading...</main>
    </div>
  )

  const profile = pet || fallbackPet

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />
      <MobileSidebar isOpen={isOpen} close={close} />
      <main className="flex-1 p-4 lg:p-6 space-y-6 overflow-x-hidden">
        <Header toggleSidebar={toggle} title="Settings" subtitle="Manage your profile and preferences." />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* Pet Profile Card */}
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="p-5 border-b flex items-center gap-3">
              <div className="w-9 h-9 bg-teal-50 rounded-lg flex items-center justify-center">
                <PawPrint size={18} className="text-teal-600" />
              </div>
              <h2 className="font-semibold text-gray-900">Pet Profile</h2>
            </div>
            <div className="p-5">
              <div className="flex items-center gap-4 mb-6">
                <img src={profile.photo} alt={profile.name} className="w-16 h-16 rounded-full object-cover border-4 border-teal-100" />
                <div>
                  <p className="font-bold text-lg text-gray-900">{profile.name}</p>
                  <p className="text-sm text-gray-500">{profile.breed}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                {[
                  { label: "Age", value: `${profile.age} years` },
                  { label: "Weight", value: `${profile.weight} kg` },
                  { label: "Vet", value: profile.vet },
                  { label: "Next Visit", value: profile.nextVetVisit },
                ].map(({ label, value }) => (
                  <div key={label} className="bg-gray-50 rounded-lg p-3">
                    <p className="text-xs text-gray-400 mb-0.5">{label}</p>
                    <p className="font-medium text-gray-800">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Owner Profile Card */}
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="p-5 border-b flex items-center gap-3">
              <div className="w-9 h-9 bg-teal-50 rounded-lg flex items-center justify-center">
                <User size={18} className="text-teal-600" />
              </div>
              <h2 className="font-semibold text-gray-900">Owner Profile</h2>
            </div>
            <form onSubmit={handleSave} className="p-5 space-y-4">
              {[
                { label: "Full Name", key: "name", type: "text" },
                { label: "Email Address", key: "email", type: "email" },
                { label: "Phone Number", key: "phone", type: "tel" },
              ].map(({ label, key, type }) => (
                <div key={key}>
                  <label className="block text-xs font-medium text-gray-500 mb-1">{label}</label>
                  <input
                    type={type}
                    value={ownerForm[key]}
                    onChange={e => setOwnerForm({ ...ownerForm, [key]: e.target.value })}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-teal-300"
                  />
                </div>
              ))}
              <button type="submit" className={`flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-medium transition-all ${saved ? "bg-green-500 text-white" : "bg-teal-600 hover:bg-teal-700 text-white"}`}>
                <Save size={14} /> {saved ? "Saved!" : "Save Changes"}
              </button>
            </form>
          </div>

          {/* Notifications Card */}
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="p-5 border-b flex items-center gap-3">
              <div className="w-9 h-9 bg-teal-50 rounded-lg flex items-center justify-center">
                <Bell size={18} className="text-teal-600" />
              </div>
              <h2 className="font-semibold text-gray-900">Notifications</h2>
            </div>
            <div className="p-5 space-y-4">
              {[
                { key: "reminders", label: "Daily Reminders", desc: "Get notified about feeding and medication" },
                { key: "vetAlerts", label: "Vet Appointment Alerts", desc: "Alerts before upcoming vet visits" },
                { key: "weeklyReport", label: "Weekly Activity Report", desc: "Summary of Buddy's week" },
                { key: "tips", label: "Health & Care Tips", desc: "Pet care advice and suggestions" },
              ].map(({ key, label, desc }) => (
                <div key={key} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-800">{label}</p>
                    <p className="text-xs text-gray-400">{desc}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setNotifs({ ...notifs, [key]: !notifs[key] })}
                    className={`relative w-11 h-6 rounded-full transition-colors duration-200 focus:outline-none ${notifs[key] ? "bg-teal-500" : "bg-gray-200"}`}
                  >
                    <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200 ${notifs[key] ? "translate-x-5" : "translate-x-0"}`} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Privacy & Security Card */}
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="p-5 border-b flex items-center gap-3">
              <div className="w-9 h-9 bg-teal-50 rounded-lg flex items-center justify-center">
                <Shield size={18} className="text-teal-600" />
              </div>
              <h2 className="font-semibold text-gray-900">Privacy &amp; Security</h2>
            </div>
            <div className="p-5 space-y-3">
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm font-medium text-gray-800">Membership</p>
                <p className="text-xs text-gray-400 mt-0.5">Premium Member · Active since Jan 2025</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm font-medium text-gray-800">Data Storage</p>
                <p className="text-xs text-gray-400 mt-0.5">Your data is stored securely in our servers</p>
              </div>
              <button className="w-full text-left text-sm text-red-400 hover:text-red-500 px-1 mt-2 transition-colors">
                Delete Account &amp; Data
              </button>
            </div>
          </div>

        </div>
      </main>
    </div>
  )
}
