import Sidebar from "../components/layout/Sidebar"
import Header from "../components/layout/Header"
import MobileSidebar from "../components/layout/MobileSidebar"
import { useSidebar } from "../hooks/useSidebar"
import PetCard from "../components/dashboard/PetCard"
import StatsCard from "../components/dashboard/StatsCard"
import ActivityChart from "../components/dashboard/ActivityChart"
import Reminders from "../components/dashboard/Reminders"

export default function Dashboard() {
  const { isOpen, toggle, close } = useSidebar()

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />
      <MobileSidebar isOpen={isOpen} close={close} />
      <main className="flex-1 p-4 lg:p-6 space-y-6 overflow-x-hidden">
        <Header toggleSidebar={toggle} />
        <PetCard />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard title="Daily Steps" value="12,450" icon="footprints" trend="+8%" />
          <StatsCard title="Calories Burned" value="840 kcal" icon="flame" trend="+5%" />
          <StatsCard title="Sleep Duration" value="14h 20m" icon="moon" trend="Normal" />
          <StatsCard title="Water Intake" value="850 ml" icon="droplet" trend="-10%" />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <ActivityChart />
          <Reminders />
        </div>
      </main>
    </div>
  )
}