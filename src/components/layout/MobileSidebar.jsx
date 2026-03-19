import { useNavigate, useLocation } from "react-router-dom"
import { PawPrint, Activity, Utensils, HeartPulse, Settings, X } from "lucide-react"

const navItems = [
  { label: "Dashboard", path: "/", icon: Activity },
  { label: "Activity Logs", path: "/activity", icon: Activity },
  { label: "Nutrition", path: "/nutrition", icon: Utensils },
  { label: "Health Records", path: "/health", icon: HeartPulse },
  { label: "Settings", path: "/settings", icon: Settings },
]

export default function MobileSidebar({ isOpen, close }) {
  const navigate = useNavigate()
  const location = useLocation()

  if (!isOpen) return null

  const handleNav = (path) => {
    navigate(path)
    close()
  }

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={close} />
      <aside className="fixed inset-y-0 left-0 w-64 bg-white shadow-xl z-50 flex flex-col justify-between lg:hidden">
        <div>
          <div className="p-6 text-teal-600 font-bold text-xl flex justify-between items-center border-b">
            <span className="flex items-center gap-2"><PawPrint /> FitPet</span>
            <button onClick={close} className="text-gray-500 hover:text-gray-700"><X size={22} /></button>
          </div>
          <nav className="px-3 py-4 space-y-1">
            {navItems.map(({ label, path, icon: Icon }) => (
              <button
                key={path}
                onClick={() => handleNav(path)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  location.pathname === path
                    ? "bg-teal-50 text-teal-700"
                    : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                }`}
              >
                <Icon size={18} /> {label}
              </button>
            ))}
          </nav>
        </div>
        <div className="p-4 border-t">
          <p className="font-semibold text-sm">Sarah Jenkins</p>
          <p className="text-xs text-gray-500">Premium Member</p>
        </div>
      </aside>
    </>
  )
}
