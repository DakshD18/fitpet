export default function StatsCard({title,value}){

  return(

    <div className="bg-white p-5 rounded-xl shadow-sm">

      <p className="text-gray-500 text-sm">{title}</p>

      <h3 className="text-xl font-bold">{value}</h3>

    </div>

  )

}