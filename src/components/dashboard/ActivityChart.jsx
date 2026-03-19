import { useState, useEffect } from 'react';

export default function ActivityChart(){
  const [activityData, setActivityData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/activity')
      .then(res => res.json())
      .then(data => {
        setActivityData(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch activity data", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="bg-white rounded-xl p-6 col-span-1 lg:col-span-2 shadow-sm flex items-center justify-center h-[256px]">
        <p className="text-gray-500">Loading activity data...</p>
      </div>
    );
  }

  return(
    <div className="bg-white rounded-xl p-6 col-span-1 lg:col-span-2 shadow-sm">
      <h3 className="font-semibold mb-6 text-gray-800">Activity Level</h3>
      <div className="flex justify-between items-end h-40">
        {activityData.map((data,i)=>(
          <div key={i} className="flex flex-col items-center w-full">
            <div className="w-full max-w-[32px] rounded-t-lg bg-teal-50 h-[120px] relative group flex justify-center">
              <div 
                className="absolute bottom-0 w-full rounded-t-lg bg-teal-500 transition-all duration-500 group-hover:bg-teal-400 group-hover:-translate-y-1" 
                style={{ height: `${data.level}%` }}
              ></div>
            </div>
            <span className="text-xs text-gray-500 mt-3 font-medium">{data.day}</span>
          </div>
        ))}
      </div>
    </div>
  )
}