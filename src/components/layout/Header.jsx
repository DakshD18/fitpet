import { Bell } from "lucide-react"

export default function Header(){
  return(

    <div className="flex justify-between items-center">

      <div>
        <h1 className="text-2xl font-bold">Good morning, Sarah</h1>
        <p className="text-gray-600">
          Here is what's happening with Buddy today.
        </p>
      </div>

      <div className="flex items-center gap-4">
        <Bell/>
        <button className="bg-teal-700 hover:bg-teal-800 text-white px-4 py-2 rounded-lg">
          + Add New Log
        </button>
      </div>

    </div>

  )
}