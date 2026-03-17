export default function ActivityChart(){

  const days = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"]

  return(

    <div className="bg-white rounded-xl p-6 col-span-2">

      <h3 className="font-semibold mb-4">Activity Level</h3>

      <div className="flex justify-between items-end h-40">

        {days.map((day,i)=>(
          <div key={i} className="flex flex-col items-center">

            <div className="bg-teal-500 w-6 rounded h-20"></div>

            <span className="text-xs text-gray-500 mt-2">{day}</span>

          </div>
        ))}

      </div>

    </div>

  )

}