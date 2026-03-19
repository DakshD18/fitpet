import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Dashboard from "./pages/Dashboard"
import ActivityLogs from "./pages/ActivityLogs"
import Nutrition from "./pages/Nutrition"
import HealthRecords from "./pages/HealthRecords"
import Settings from "./pages/Settings"

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/activity" element={<ActivityLogs />} />
        <Route path="/nutrition" element={<Nutrition />} />
        <Route path="/health" element={<HealthRecords />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </Router>
  )
}

export default App