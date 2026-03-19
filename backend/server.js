import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// ─── DATA ────────────────────────────────────────────────

const activityData = [
  { day: 'Mon', level: 60 },
  { day: 'Tue', level: 85 },
  { day: 'Wed', level: 45 },
  { day: 'Thu', level: 90 },
  { day: 'Fri', level: 75 },
  { day: 'Sat', level: 100 },
  { day: 'Sun', level: 80 },
];

const remindersData = [
  { id: 1, title: 'Heartworm Medication', time: '09:30 AM', note: 'With food', done: false },
  { id: 2, title: 'Morning Walk', time: '10:00 AM', note: '2.5 km route', done: false },
  { id: 3, title: 'Lunch Time', time: '01:00 PM', note: '2 cups dry food', done: false },
  { id: 4, title: 'Evening Grooming', time: '05:30 PM', note: 'Brush coat + nail trim', done: false },
];

let activityLogs = [
  { id: 1, date: '2026-03-19', type: 'Walk', duration: 35, distance: 2.5, calories: 180, notes: 'Park loop' },
  { id: 2, date: '2026-03-18', type: 'Fetch', duration: 20, distance: 0.5, calories: 90, notes: 'Backyard session' },
  { id: 3, date: '2026-03-17', type: 'Swim', duration: 15, distance: 0.2, calories: 75, notes: 'Lake visit' },
  { id: 4, date: '2026-03-16', type: 'Walk', duration: 45, distance: 3.2, calories: 220, notes: 'Neighbourhood trail' },
  { id: 5, date: '2026-03-15', type: 'Agility', duration: 25, distance: 1.0, calories: 130, notes: 'Training session' },
];

let nutritionLogs = [
  { id: 1, date: '2026-03-19', meal: 'Breakfast', food: 'Premium Dry Kibble', amount: '1.5 cups', calories: 420, time: '08:00 AM' },
  { id: 2, date: '2026-03-19', meal: 'Lunch', food: 'Wet Food + Kibble Mix', amount: '1 cup', calories: 310, time: '01:00 PM' },
  { id: 3, date: '2026-03-19', meal: 'Dinner', food: 'Premium Dry Kibble', amount: '1.5 cups', calories: 420, time: '07:00 PM' },
  { id: 4, date: '2026-03-18', meal: 'Breakfast', food: 'Premium Dry Kibble', amount: '1.5 cups', calories: 420, time: '08:00 AM' },
  { id: 5, date: '2026-03-18', meal: 'Dinner', food: 'Grilled Chicken + Rice', amount: '1 cup', calories: 380, time: '07:00 PM' },
];

let healthRecords = [
  { id: 1, date: '2026-01-10', type: 'Vaccination', title: 'Rabies Booster', vet: 'Dr. Emily Carter', notes: 'Next due Jan 2027', status: 'Completed' },
  { id: 2, date: '2025-10-15', type: 'Check-up', title: 'Annual Physical Exam', vet: 'Dr. Emily Carter', notes: 'All clear, weight 32kg', status: 'Completed' },
  { id: 3, date: '2026-03-05', type: 'Treatment', title: 'Flea & Tick Prevention', vet: 'Dr. Emily Carter', notes: 'NexGard monthly dose', status: 'Completed' },
  { id: 4, date: '2026-10-15', type: 'Check-up', title: 'Annual Physical Exam', vet: 'Dr. Emily Carter', notes: 'Scheduled', status: 'Upcoming' },
  { id: 5, date: '2026-04-01', type: 'Vaccination', title: 'DHPP Booster', vet: 'Dr. Emily Carter', notes: 'Due next month', status: 'Upcoming' },
];

const petProfile = {
  name: 'Buddy',
  breed: 'Golden Retriever',
  age: 3,
  weight: 32,
  owner: 'Sarah Jenkins',
  memberType: 'Premium Member',
  photo: 'https://images.unsplash.com/photo-1552053831-71594a27632d',
  nextVetVisit: 'Oct 15, 2026',
  vet: 'Dr. Emily Carter',
};

// ─── ROUTES ────────────────────────────────────────────────

// Dashboard
app.get('/api/activity', (req, res) => res.json(activityData));
app.get('/api/reminders', (req, res) => res.json(remindersData));
app.patch('/api/reminders/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const item = remindersData.find(r => r.id === id);
  if (!item) return res.status(404).json({ error: 'Not found' });
  Object.assign(item, req.body);
  res.json(item);
});

// Pet Profile
app.get('/api/pet', (req, res) => res.json(petProfile));

// Activity Logs
app.get('/api/logs', (req, res) => res.json(activityLogs));
app.post('/api/logs', (req, res) => {
  const newLog = { id: activityLogs.length + 1, ...req.body };
  activityLogs.unshift(newLog);
  res.status(201).json(newLog);
});
app.delete('/api/logs/:id', (req, res) => {
  const id = parseInt(req.params.id);
  activityLogs = activityLogs.filter(l => l.id !== id);
  res.json({ success: true });
});

// Nutrition
app.get('/api/nutrition', (req, res) => res.json(nutritionLogs));
app.post('/api/nutrition', (req, res) => {
  const newLog = { id: nutritionLogs.length + 1, ...req.body };
  nutritionLogs.unshift(newLog);
  res.status(201).json(newLog);
});
app.delete('/api/nutrition/:id', (req, res) => {
  const id = parseInt(req.params.id);
  nutritionLogs = nutritionLogs.filter(l => l.id !== id);
  res.json({ success: true });
});

// Health Records
app.get('/api/health', (req, res) => res.json(healthRecords));
app.post('/api/health', (req, res) => {
  const newRecord = { id: healthRecords.length + 1, ...req.body };
  healthRecords.unshift(newRecord);
  res.status(201).json(newRecord);
});
app.delete('/api/health/:id', (req, res) => {
  const id = parseInt(req.params.id);
  healthRecords = healthRecords.filter(r => r.id !== id);
  res.json({ success: true });
});

// ─── START ────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`✅ FitPet backend running on http://localhost:${PORT}`);
});
