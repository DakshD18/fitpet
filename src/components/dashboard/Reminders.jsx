export default function Reminders(){

  return(

    <div className="bg-white rounded-xl p-6 space-y-4">

      <h3 className="font-semibold">Upcoming Reminders</h3>

      <div className="border p-3 rounded">
        <p className="font-medium">Heartworm Medication</p>
        <p className="text-xs text-gray-500">09:30 AM • With food</p>
      </div>

      <div className="border p-3 rounded">
        <p className="font-medium">Morning Walk</p>
        <p className="text-xs text-gray-500">10:00 AM • 2.5 km route</p>
      </div>

      <div className="border p-3 rounded">
        <p className="font-medium">Lunch Time</p>
        <p className="text-xs text-gray-500">01:00 PM • 2 cups dry food</p>
      </div>

    </div>

  )

}