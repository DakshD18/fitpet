import { PawPrint, Activity, Utensils, HeartPulse, Settings } from "lucide-react"

export default function Sidebar(){
  return(
    <aside className="w-64 bg-white shadow-sm hidden lg:flex flex-col justify-between">

      <div>
        <div className="p-6 text-teal-600 font-bold text-xl flex items-center gap-2">
          <PawPrint/> FitPet
        </div>

        <nav className="px-4 space-y-3">
          <p className="text-gray-600 flex gap-2"><Activity/> Dashboard</p>
          <p className="text-gray-600">Activity Logs</p>
          <p className="text-gray-600 flex gap-2"><Utensils/> Nutrition</p>
          <p className="text-gray-600 flex gap-2"><HeartPulse/> Health Records</p>
          <p className="text-gray-600 flex gap-2"><Settings/> Settings</p>
        </nav>
      </div>

      <div className="p-4 border-t">
        <p className="font-semibold">Sarah Jenkins</p>
        <p className="text-xs text-gray-500">Premium Member</p>
      </div>

    </aside>
  )
}