export default function PetCard(){

  return(

    <div className="bg-teal-800 text-white rounded-2xl p-6 flex justify-between items-center">

      <div className="flex items-center gap-4">

        <img
          src="https://images.unsplash.com/photo-1552053831-71594a27632d"
          alt="Buddy the Golden Retriever"
          className="w-20 h-20 rounded-full object-cover border-4 border-white"
        />

        <div>
          <h2 className="text-2xl font-bold">Buddy</h2>
          <p className="text-sm">
            Golden Retriever • 3 Years Old • 32 kg
          </p>

          <button className="mt-3 border border-white px-4 py-1 rounded hover:bg-white hover:text-teal-800 transition-colors">
            View Full Profile
          </button>
        </div>

      </div>

      <div className="text-right">
        <p className="text-sm">Next Vet Visit</p>
        <p className="text-xl font-semibold">Oct 15, 2023</p>
        <p className="text-sm">Dr. Sarah Jenkins</p>
      </div>

    </div>

  )

}