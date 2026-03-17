import Sidebar from "../components/layout/Sidebar"
import Header from "../components/layout/Header"
import PetCard from "../components/dashboard/PetCard"
import StatsCard from "../components/dashboard/StatsCard"
import ActivityChart from "../components/dashboard/ActivityChart"
import Reminders from "../components/dashboard/Reminders"

export default function Dashboard() {
  return (
    <div className="flex min-h-screen bg-gray-100">

      <Sidebar />

      <main className="flex-1 p-6 space-y-6">

        <Header />

        <PetCard />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard title="Daily Steps" value="12,450" />
          <StatsCard title="Calories Burned" value="840 kcal" />
          <StatsCard title="Sleep Duration" value="14h 20m" />
          <StatsCard title="Water Intake" value="850 ml" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <ActivityChart />
          <Reminders />
        </div>

      </main>

    </div>
  )
}