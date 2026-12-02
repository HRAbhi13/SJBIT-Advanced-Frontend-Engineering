import React, { useEffect, useState } from 'react';

interface Habit {
  id: number;
  name: string;
  category: string;
  difficulty: string;
  completed: boolean;
  date: string;
}

interface HabitForm {
  name: string;
  category: string;
  difficulty: string;
}

const STORAGE_KEY = 'habitflow_data';

const initialForm: HabitForm = {
  name: '',
  category: 'Fitness',
  difficulty: 'Easy'
};

const demoHabits: Habit[] = [
  {
    id: 1,
    name: 'Morning Workout',
    category: 'Fitness',
    difficulty: 'Hard',
    completed: true,
    date: new Date().toISOString().slice(0, 10)
  },
  {
    id: 2,
    name: 'Read 10 Pages',
    category: 'Learning',
    difficulty: 'Easy',
    completed: false,
    date: new Date().toISOString().slice(0, 10)
  },
  {
    id: 3,
    name: 'Drink 3L Water',
    category: 'Health',
    difficulty: 'Medium',
    completed: true,
    date: new Date().toISOString().slice(0, 10)
  }
];

// PURE VALIDATION FUNCTION
const validateForm = (form: HabitForm) => {
  const errors: Record<string, string> = {};

  if (form.name.trim().length < 3) {
    errors.name = 'Habit name must have at least 3 characters.';
  }

  if (form.name.trim().length > 35) {
    errors.name = 'Habit name cannot exceed 35 characters.';
  }

  return errors;
};

// SIBLING A: HABIT CARD
interface HabitCardProps {
  habit: Habit;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

const HabitCard: React.FC<HabitCardProps> = ({
  habit,
  onToggle,
  onDelete
}) => {
  const [expanded, setExpanded] = useState(false);

  const difficultyColor =
    habit.difficulty === 'Hard' ? '#fb7185' :
    habit.difficulty === 'Medium' ? '#fbbf24' :
    '#4ade80';

  return (
    <div
      onClick={() => setExpanded(!expanded)}
      style={{
        background: '#1e293b',
        padding: 18,
        borderRadius: 15,
        marginBottom: 13,
        border: habit.completed
          ? '1px solid #4ade80'
          : '1px solid #334155',
        cursor: 'pointer'
      }}
    >
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 10
      }}>
        <div>
          <h3 style={{
            margin: 5,
            color: habit.completed ? '#4ade80' : 'white',
            textDecoration: habit.completed ? 'line-through' : 'none'
          }}>
            {habit.completed ? '✓' : '○'} {habit.name}
          </h3>

          <small style={{ color: '#94a3b8' }}>
            {habit.category}
          </small>

          <p style={{
            color: difficultyColor,
            margin: '6px 5px',
            fontSize: 12
          }}>
            ● {habit.difficulty} Difficulty
          </p>
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggle(habit.id);
          }}
          style={{
            background: habit.completed ? '#334155' : '#16a34a',
            color: 'white',
            border: 'none',
            padding: '10px 12px',
            borderRadius: 9,
            cursor: 'pointer'
          }}
        >
          {habit.completed ? 'Undo' : 'Complete'}
        </button>
      </div>

      {expanded && (
        <div style={{
          background: '#0f172a',
          padding: 12,
          marginTop: 12,
          borderRadius: 9
        }}>
          <p style={{ color: '#94a3b8' }}>
            Created: {habit.date}
          </p>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete(habit.id);
            }}
            style={{
              background: '#be123c',
              color: 'white',
              border: 'none',
              padding: 9,
              borderRadius: 7,
              cursor: 'pointer'
            }}
          >
            🗑 Delete Habit
          </button>
        </div>
      )}
    </div>
  );
};

// MAIN PARENT COMPONENT
export const Mod10_StudentWorkspace: React.FC = () => {

  // LAZY INITIALIZATION FROM LOCAL STORAGE
  const [habits, setHabits] = useState<Habit[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);

      if (saved !== null) {
        const parsed = JSON.parse(saved);

        if (Array.isArray(parsed)) {
          return parsed;
        }
      }
    } catch {
      console.error('Unable to load saved habits.');
    }

    return demoHabits;
  });

  const [form, setForm] = useState<HabitForm>(initialForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [filter, setFilter] = useState('ALL');

  // AUTO SAVE
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
  }, [habits]);

  // CONTROLLED FORM
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    const updated = {
      ...form,
      [name]: value
    };

    setForm(updated);
    setErrors(validateForm(updated));
  };

  // TOUCHED STATE
  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement>
  ) => {
    setTouched(prev => ({
      ...prev,
      [e.target.name]: true
    }));
  };

  // ADD HABIT
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const validationErrors = validateForm(form);

    setErrors(validationErrors);
    setTouched({ name: true });

    if (Object.keys(validationErrors).length === 0) {
      const newHabit: Habit = {
        id: Date.now(),
        name: form.name.trim(),
        category: form.category,
        difficulty: form.difficulty,
        completed: false,
        date: new Date().toISOString().slice(0, 10)
      };

      setHabits(prev => [newHabit, ...prev]);
      setForm(initialForm);
      setErrors({});
      setTouched({});
    }
  };

  // TOGGLE HABIT
  const toggleHabit = (id: number) => {
    setHabits(prev =>
      prev.map(habit =>
        habit.id === id
          ? { ...habit, completed: !habit.completed }
          : habit
      )
    );
  };

  // DELETE HABIT
  const deleteHabit = (id: number) => {
    setHabits(prev =>
      prev.filter(habit => habit.id !== id)
    );
  };

  // FILTER HABITS
  const filteredHabits = habits.filter(habit => {
    if (filter === 'ACTIVE') return !habit.completed;
    if (filter === 'COMPLETED') return habit.completed;
    return true;
  });

  // LIVE STATISTICS
  const completedCount = habits.filter(
    habit => habit.completed
  ).length;

  const progress = habits.length
    ? Math.round((completedCount / habits.length) * 100)
    : 0;

  const resetData = () => {
    setHabits(demoHabits);
    setForm(initialForm);
    setErrors({});
    setTouched({});
    setFilter('ALL');
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: 12,
    background: '#0f172a',
    color: 'white',
    border: '1px solid #475569',
    borderRadius: 9,
    marginTop: 8,
    marginBottom: 12,
    boxSizing: 'border-box'
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: '#020617',
      color: 'white',
      padding: 25,
      fontFamily: 'Arial'
    }}>

      {/* HEADER */}
      <div style={{
        background: 'linear-gradient(120deg, #064e3b, #0f172a)',
        padding: 28,
        borderRadius: 20,
        border: '1px solid #166534'
      }}>
        <p style={{ color: '#4ade80', letterSpacing: 3 }}>
          PERSONAL PRODUCTIVITY SYSTEM
        </p>

        <h1 style={{ fontSize: 34, margin: '10px 0' }}>
          🌱 HABITFLOW
        </h1>

        <h3 style={{ color: '#cbd5e1' }}>
          Small Habits. Massive Results.
        </h3>

        <p style={{ color: '#94a3b8' }}>
          Build consistency, one day at a time.
        </p>

        <span style={{
          background: '#14532d',
          color: '#86efac',
          padding: '8px 13px',
          borderRadius: 20,
          fontSize: 12
        }}>
          💾 LOCAL STORAGE ACTIVE
        </span>
      </div>

      {/* PROGRESS DASHBOARD */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 15,
        marginTop: 22
      }}>
        <div style={{
          background: '#1e293b',
          padding: 20,
          borderRadius: 15,
          flex: '1 1 160px'
        }}>
          <p style={{ color: '#94a3b8' }}>TOTAL HABITS</p>
          <h1>{habits.length}</h1>
        </div>

        <div style={{
          background: '#1e293b',
          padding: 20,
          borderRadius: 15,
          flex: '1 1 160px'
        }}>
          <p style={{ color: '#94a3b8' }}>COMPLETED</p>
          <h1 style={{ color: '#4ade80' }}>
            {completedCount}
          </h1>
        </div>

        <div style={{
          background: '#1e293b',
          padding: 20,
          borderRadius: 15,
          flex: '1 1 160px'
        }}>
          <p style={{ color: '#94a3b8' }}>REMAINING</p>
          <h1 style={{ color: '#fbbf24' }}>
            {habits.length - completedCount}
          </h1>
        </div>

        <div style={{
          background: '#1e293b',
          padding: 20,
          borderRadius: 15,
          flex: '1 1 160px'
        }}>
          <p style={{ color: '#94a3b8' }}>SUCCESS RATE</p>
          <h1 style={{ color: '#38bdf8' }}>
            {progress}%
          </h1>
        </div>
      </div>

      {/* PROGRESS BAR */}
      <div style={{
        background: '#1e293b',
        padding: 20,
        borderRadius: 15,
        marginTop: 18
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between'
        }}>
          <b>Today's Progress</b>
          <b style={{ color: '#4ade80' }}>{progress}%</b>
        </div>

        <div style={{
          height: 12,
          background: '#334155',
          borderRadius: 20,
          marginTop: 15,
          overflow: 'hidden'
        }}>
          <div style={{
            height: '100%',
            width: `${progress}%`,
            background: '#4ade80',
            borderRadius: 20,
            transition: 'width 0.3s'
          }} />
        </div>
      </div>

      {/* MAIN SECTION */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 22,
        marginTop: 25,
        alignItems: 'flex-start'
      }}>

        {/* ADD HABIT FORM */}
        <div style={{
          background: '#1e293b',
          padding: 22,
          borderRadius: 17,
          flex: '1 1 270px'
        }}>
          <h2>＋ Create New Habit</h2>

          <form onSubmit={handleSubmit} noValidate>

            <label>Habit Name</label>

            <input
              style={inputStyle}
              name="name"
              placeholder="Example: Learn React"
              value={form.name}
              onChange={handleChange}
              onBlur={handleBlur}
            />

            {touched.name && errors.name && (
              <p style={{ color: '#fb7185', fontSize: 13 }}>
                ⚠ {errors.name}
              </p>
            )}

            <label>Category</label>

            <select
              style={inputStyle}
              name="category"
              value={form.category}
              onChange={handleChange}
            >
              <option>Fitness</option>
              <option>Learning</option>
              <option>Health</option>
              <option>Personal</option>
              <option>Career</option>
            </select>

            <label>Difficulty</label>

            <select
              style={inputStyle}
              name="difficulty"
              value={form.difficulty}
              onChange={handleChange}
            >
              <option>Easy</option>
              <option>Medium</option>
              <option>Hard</option>
            </select>

            <button
              type="submit"
              style={{
                width: '100%',
                background: '#16a34a',
                color: 'white',
                padding: 13,
                border: 'none',
                borderRadius: 9,
                fontWeight: 'bold',
                cursor: 'pointer'
              }}
            >
              + Add Habit
            </button>

          </form>

          <button
            onClick={resetData}
            style={{
              width: '100%',
              background: '#334155',
              color: 'white',
              padding: 12,
              border: 'none',
              borderRadius: 9,
              marginTop: 12,
              cursor: 'pointer'
            }}
          >
            🔄 Reset Demo Data
          </button>
        </div>

        {/* HABIT LIST */}
        <div style={{
          background: '#0f172a',
          padding: 22,
          borderRadius: 17,
          flex: '2 1 350px',
          border: '1px solid #334155'
        }}>
          <h2>📋 My Daily Habits</h2>

          {/* FILTER TABS */}
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 9,
            margin: '18px 0'
          }}>
            {['ALL', 'ACTIVE', 'COMPLETED'].map(tab => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                style={{
                  background: filter === tab ? '#16a34a' : '#1e293b',
                  color: 'white',
                  padding: '10px 15px',
                  border: 'none',
                  borderRadius: 8,
                  cursor: 'pointer'
                }}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* CONDITIONAL RENDERING */}
          {filteredHabits.length === 0 ? (
            <div style={{
              textAlign: 'center',
              padding: 30,
              background: '#1e293b',
              borderRadius: 12
            }}>
              <h2>🌙 Nothing Here!</h2>
              <p style={{ color: '#94a3b8' }}>
                Add a new habit or change the filter.
              </p>
            </div>
          ) : (
            filteredHabits.map(habit => (
              <HabitCard
                key={habit.id}
                habit={habit}
                onToggle={toggleHabit}
                onDelete={deleteHabit}
              />
            ))
          )}
        </div>
      </div>

      <p style={{
        textAlign: 'center',
        color: '#4ade80',
        marginTop: 30,
        letterSpacing: 2
      }}>
        BUILD DISCIPLINE. BUILD YOUR FUTURE.
      </p>

    </div>
  );
};