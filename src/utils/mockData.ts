import { COLORS } from './constants';

// ─── TYPES ───────────────────────────────────────────────
export interface Exercise {
  id: string;
  name: string;
  sets: number;
  reps: string;
  restSec: number;
}

export interface Workout {
  id: string;
  title: string;
  description: string;
  duration: string;
  calories: number;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  type: string;
  tags: string[];
  image: any; // require() asset
  isPremium: boolean;
  exercises: Exercise[];
}

export interface Category {
  id: string;
  title: string;
  count: string;
  icon: string;
  gradient: [string, string];
  isPremium?: boolean;
  workoutIds: string[];
}

export interface ScheduleEntry {
  id: string;
  workoutId: string;
  type: string;
  duration: string;
  title: string;
  color: string;
  image: any;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatarInitials: string;
  memberSince: string;
  stats: {
    totalWorkouts: number;
    totalMinutes: number;
    currentStreak: number;
    longestStreak: number;
  };
}

// ─── MOCK EXERCISES ──────────────────────────────────────
const EXERCISES_DUMBBELL: Exercise[] = [
  { id: 'e1', name: 'Dumbbell Bench Press', sets: 4, reps: '10-12', restSec: 60 },
  { id: 'e2', name: 'Dumbbell Fly', sets: 3, reps: '12-15', restSec: 45 },
  { id: 'e3', name: 'Overhead Tricep Extension', sets: 3, reps: '10-12', restSec: 45 },
  { id: 'e4', name: 'Hammer Curl', sets: 3, reps: '12', restSec: 45 },
  { id: 'e5', name: 'Lateral Raise', sets: 4, reps: '15', restSec: 30 },
];

const EXERCISES_LOWER: Exercise[] = [
  { id: 'e6', name: 'Barbell Squat', sets: 4, reps: '8-10', restSec: 90 },
  { id: 'e7', name: 'Romanian Deadlift', sets: 4, reps: '10-12', restSec: 75 },
  { id: 'e8', name: 'Walking Lunges', sets: 3, reps: '12 each', restSec: 60 },
  { id: 'e9', name: 'Leg Press', sets: 3, reps: '12-15', restSec: 60 },
  { id: 'e10', name: 'Calf Raise', sets: 4, reps: '15-20', restSec: 30 },
];

const EXERCISES_HIIT: Exercise[] = [
  { id: 'e11', name: 'Burpees', sets: 4, reps: '45 sec', restSec: 15 },
  { id: 'e12', name: 'Mountain Climbers', sets: 4, reps: '45 sec', restSec: 15 },
  { id: 'e13', name: 'Jump Squat', sets: 4, reps: '45 sec', restSec: 15 },
  { id: 'e14', name: 'High Knees', sets: 4, reps: '45 sec', restSec: 15 },
  { id: 'e15', name: 'Plank Hold', sets: 3, reps: '60 sec', restSec: 30 },
];

const EXERCISES_YOGA: Exercise[] = [
  { id: 'e16', name: 'Sun Salutation A', sets: 5, reps: '1 flow', restSec: 10 },
  { id: 'e17', name: 'Warrior II Hold', sets: 2, reps: '45 sec each', restSec: 15 },
  { id: 'e18', name: 'Triangle Pose', sets: 2, reps: '30 sec each', restSec: 10 },
  { id: 'e19', name: 'Pigeon Pose', sets: 2, reps: '60 sec each', restSec: 15 },
  { id: 'e20', name: 'Savasana', sets: 1, reps: '5 min', restSec: 0 },
];

const EXERCISES_CORE: Exercise[] = [
  { id: 'e21', name: 'Plank', sets: 3, reps: '60 sec', restSec: 30 },
  { id: 'e22', name: 'Russian Twist', sets: 3, reps: '20 each', restSec: 30 },
  { id: 'e23', name: 'Bicycle Crunch', sets: 3, reps: '20 each', restSec: 30 },
  { id: 'e24', name: 'Leg Raise', sets: 3, reps: '15', restSec: 30 },
  { id: 'e25', name: 'Dead Bug', sets: 3, reps: '12 each', restSec: 30 },
];

const EXERCISES_ENDURANCE: Exercise[] = [
  { id: 'e26', name: 'Medicine Ball Lunge', sets: 4, reps: '12 each', restSec: 45 },
  { id: 'e27', name: 'Box Jump', sets: 3, reps: '10', restSec: 60 },
  { id: 'e28', name: 'Battle Ropes', sets: 4, reps: '30 sec', restSec: 30 },
  { id: 'e29', name: 'Rowing Machine', sets: 3, reps: '500m', restSec: 60 },
  { id: 'e30', name: 'Farmer Walk', sets: 3, reps: '40m', restSec: 45 },
];

// ─── MOCK WORKOUTS ───────────────────────────────────────
export const MOCK_WORKOUTS: Workout[] = [
  {
    id: 'w1',
    title: 'Ultimate Dumbbell Burn and Build',
    description: 'An intense upper-body session designed to sculpt your arms, chest, and shoulders using only dumbbells. Perfect for the gym or home setup.',
    duration: '35 Min',
    calories: 320,
    level: 'Intermediate',
    type: 'Strength',
    tags: ['Core Rune', 'Endurance Build'],
    image: require('../../assets/images/workout1.jpg'),
    isPremium: false,
    exercises: EXERCISES_DUMBBELL,
  },
  {
    id: 'w2',
    title: 'Lower Body Power',
    description: 'Build explosive legs and glutes with this powerful lower body routine. Combines compound movements for maximum muscle activation.',
    duration: '40 Min',
    calories: 400,
    level: 'Advanced',
    type: 'Strength',
    tags: ['Boost-Up', 'Flex Focus'],
    image: require('../../assets/images/workout2.jpg'),
    isPremium: true,
    exercises: EXERCISES_LOWER,
  },
  {
    id: 'w3',
    title: 'HIIT Cardio Blast',
    description: 'A high-intensity interval session that torches calories and boosts your metabolism. No equipment needed—just your body and determination.',
    duration: '25 Min',
    calories: 450,
    level: 'Intermediate',
    type: 'Cardio',
    tags: ['Fat Burn', 'Metabolic'],
    image: require('../../assets/images/workout1.jpg'),
    isPremium: false,
    exercises: EXERCISES_HIIT,
  },
  {
    id: 'w4',
    title: 'Morning Yoga Flow',
    description: 'Start your day with a gentle yet energizing yoga flow. Improves flexibility, relieves tension, and sets a calm, focused mindset.',
    duration: '30 Min',
    calories: 150,
    level: 'Beginner',
    type: 'Flexibility',
    tags: ['Mindfulness', 'Recovery'],
    image: require('../../assets/images/workout2.jpg'),
    isPremium: false,
    exercises: EXERCISES_YOGA,
  },
  {
    id: 'w5',
    title: 'Core Annihilator',
    description: 'This ab-focused workout will challenge every angle of your core. Build a rock-solid midsection with progressive movements.',
    duration: '20 Min',
    calories: 220,
    level: 'Advanced',
    type: 'Core',
    tags: ['Six Pack', 'Stability'],
    image: require('../../assets/images/workout1.jpg'),
    isPremium: true,
    exercises: EXERCISES_CORE,
  },
  {
    id: 'w6',
    title: 'Lower Body Kickstart',
    description: 'A balanced lower body workout mixing strength and endurance. Great to develop functional power and athletic conditioning.',
    duration: '30 Min',
    calories: 350,
    level: 'Intermediate',
    type: 'Strength',
    tags: ['Legs', 'Conditioning'],
    image: require('../../assets/images/schedule1.jpg'),
    isPremium: false,
    exercises: EXERCISES_LOWER,
  },
  {
    id: 'w7',
    title: 'Medicine Ball Lunge',
    description: 'An endurance-focused circuit that combines medicine ball exercises with dynamic lunges. Builds both stamina and coordination.',
    duration: '25 Min',
    calories: 280,
    level: 'Intermediate',
    type: 'Endurance',
    tags: ['Functional', 'Agility'],
    image: require('../../assets/images/schedule2.jpg'),
    isPremium: false,
    exercises: EXERCISES_ENDURANCE,
  },
];

// ─── MOCK CATEGORIES ─────────────────────────────────────
export const MOCK_CATEGORIES: Category[] = [
  {
    id: 'c1',
    title: 'ON-DEMAND\nCLASSES',
    count: '27 SESSIONS',
    icon: 'play-circle',
    gradient: ['#FF512F', '#DD2476'],
    workoutIds: ['w1', 'w3', 'w4'],
  },
  {
    id: 'c2',
    title: 'PROGRAMS BY\nRUNE',
    count: '3 INSTRUCTORS',
    icon: 'flash',
    gradient: ['#1A2980', '#26D0CE'],
    isPremium: true,
    workoutIds: ['w2', 'w5'],
  },
  {
    id: 'c3',
    title: 'WORKOUT\nCOLLECTION',
    count: '29 PLAYLISTS',
    icon: 'albums',
    gradient: ['#4CB8C4', '#3CD3AD'],
    workoutIds: ['w1', 'w6', 'w7'],
  },
  {
    id: 'c4',
    title: 'MOVEMENT\nLIBRARY',
    count: '25 PLAYLISTS',
    icon: 'barbell',
    gradient: ['#FF9966', '#FF5E62'],
    workoutIds: ['w3', 'w4', 'w6'],
  },
];

// ─── MOCK SCHEDULE ───────────────────────────────────────
export const MOCK_SCHEDULE: ScheduleEntry[] = [
  { id: 's1', workoutId: 'w6', type: 'Strength', duration: '30:00 Min', title: 'Lower Body Kickstart', color: COLORS.primary, image: require('../../assets/images/schedule1.jpg') },
  { id: 's2', workoutId: 'w7', type: 'Endurance', duration: '25:00 Min', title: 'Medicine Ball Lunge', color: COLORS.warning, image: require('../../assets/images/schedule2.jpg') },
  { id: 's3', workoutId: 'w3', type: 'Cardio', duration: '25:00 Min', title: 'HIIT Cardio Blast', color: COLORS.error, image: require('../../assets/images/workout1.jpg') },
];

// ─── MOCK DATES ──────────────────────────────────────────
export const MOCK_DATES = [
  { day: 'Sat', num: '04' },
  { day: 'Sun', num: '05' },
  { day: 'Mon', num: '06', active: true },
  { day: 'Tue', num: '07' },
  { day: 'Wed', num: '08', hasWorkout: true },
  { day: 'Thu', num: '09' },
  { day: 'Fri', num: '10' },
];

// ─── MOCK USER ───────────────────────────────────────────
export const MOCK_USER: UserProfile = {
  id: 'u1',
  name: 'Alex Martin',
  email: 'alex.martin@runefitness.app',
  avatarInitials: 'AM',
  memberSince: 'Oct 2024',
  stats: {
    totalWorkouts: 47,
    totalMinutes: 1420,
    currentStreak: 5,
    longestStreak: 14,
  },
};

// ─── HELPERS ─────────────────────────────────────────────
export const getWorkoutById = (id: string): Workout | undefined =>
  MOCK_WORKOUTS.find(w => w.id === id);

export const getWorkoutsByCategory = (categoryId: string): Workout[] => {
  const category = MOCK_CATEGORIES.find(c => c.id === categoryId);
  if (!category) return [];
  return category.workoutIds
    .map(id => MOCK_WORKOUTS.find(w => w.id === id))
    .filter(Boolean) as Workout[];
};
