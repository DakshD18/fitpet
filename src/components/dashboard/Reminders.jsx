import { useState, useEffect } from 'react';

export default function Reminders(){
  const [reminders, setReminders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/reminders')
      .then(res => res.json())
      .then(data => {
        setReminders(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch reminders", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="bg-white rounded-xl p-6 space-y-4 shadow-sm h-[300px] flex items-center justify-center">
        <p className="text-gray-500">Loading reminders...</p>
      </div>
    );
  }

  return(
    <div className="bg-white rounded-xl p-6 space-y-4 shadow-sm">
      <h3 className="font-semibold text-gray-800">Upcoming Reminders</h3>
      
      <div className="space-y-3">
        {reminders.map(reminder => (
          <div key={reminder.id} className="border border-gray-100 bg-gray-50 p-3 rounded-lg hover:shadow-sm transition-shadow">
            <p className="font-medium text-gray-800">{reminder.title}</p>
            <p className="text-xs text-gray-500 mt-1">{reminder.time} • {reminder.note}</p>
          </div>
        ))}
      </div>
    </div>
  )
}