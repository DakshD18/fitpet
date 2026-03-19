import { Bell, Menu } from "lucide-react"

export default function Header({ toggleSidebar, title, subtitle }) {
  return (
    <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm lg:bg-transparent lg:p-0 lg:shadow-none">
      <div className="flex items-center gap-4">
        <button className="lg:hidden text-gray-600 hover:text-gray-900" onClick={toggleSidebar}>
          <Menu size={24} />
        </button>
        <div>
          <h1 className="text-xl lg:text-2xl font-bold">{title || "Good morning, Sarah"}</h1>
          <p className="text-sm text-gray-500 hidden sm:block">
            {subtitle || "Here is what's happening with Buddy today."}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <Bell size={22} className="text-gray-500 cursor-pointer hover:text-teal-600 transition-colors" />
      </div>
    </div>
  )
}