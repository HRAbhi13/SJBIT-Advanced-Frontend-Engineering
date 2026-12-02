import React, { useState } from 'react';

type Task = {
  id: number;
  title: string;
  category: string;
  completed: boolean;
};

const initialTasks: Task[] = [
  { id: 101, title: 'Complete React Assignment', category: 'College', completed: false },
  { id: 102, title: 'Practice DSA Problems', category: 'Coding', completed: true },
  { id: 103, title: 'Revise JavaScript', category: 'Learning', completed: false },
  { id: 104, title: 'Build Portfolio Website', category: 'Project', completed: false },
  { id: 105, title: 'Read Technical Documentation', category: 'Learning', completed: true }
];

export const Mod05_StudentWorkspace: React.FC = () => {

  const [tasks, setTasks] = useState(initialTasks);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('ALL');
  const [newTask, setNewTask] = useState('');

  // Filter tasks without modifying original array
  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === 'ALL' ||
      (filter === 'PENDING' && !task.completed) ||
      (filter === 'COMPLETED' && task.completed);

    return matchesSearch && matchesFilter;
  });

  // Add a new task
  const addTask = () => {
    if (newTask.trim() === '') return;

    setTasks(prev => [
      ...prev,
      {
        id: Date.now(),
        title: newTask,
        category: 'Personal',
        completed: false
      }
    ]);

    setNewTask('');
  };

  // Change task status
  const toggleTask = (id: number) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  // Delete a task
  const deleteTask = (id: number) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  };

  // Reset everything
  const resetTasks = () => {
    setTasks(initialTasks);
    setSearch('');
    setFilter('ALL');
    setNewTask('');
  };

  const completedCount = tasks.filter(t => t.completed).length;

  return (
    <div style={{
      background: '#f8fafc',
      minHeight: '100vh',
      padding: 25,
      fontFamily: 'Arial',
      color: '#1e293b'
    }}>

      {/* Header */}
      <div style={{
        background: '#0f172a',
        color: 'white',
        padding: 28,
        borderRadius: 18
      }}>
        <h1 style={{ color: '#38bdf8' }}>⚡ TaskForge</h1>
        <p>Plan Smart. Work Hard. Finish Strong.</p>

        <h2>{completedCount} / {tasks.length} Tasks Completed</h2>

        <div style={{
          background: '#334155',
          height: 9,
          borderRadius: 10
        }}>
          <div style={{
            background: '#38bdf8',
            height: 9,
            width: tasks.length
              ? `${completedCount / tasks.length * 100}%`
              : '0%',
            borderRadius: 10
          }} />
        </div>
      </div>

      {/* Add Task */}
      <div style={{
        background: 'white',
        padding: 22,
        marginTop: 22,
        borderRadius: 15
      }}>
        <h2>➕ Create New Task</h2>

        <div style={{
          display: 'flex',
          gap: 10,
          flexWrap: 'wrap'
        }}>
          <input
            value={newTask}
            onChange={e => setNewTask(e.target.value)}
            onKeyDown={e => {
              if (e.key === 'Enter') addTask();
            }}
            placeholder="Enter your task..."
            style={{
              flex: 1,
              minWidth: 180,
              padding: 13,
              border: '1px solid #cbd5e1',
              borderRadius: 8
            }}
          />

          <button
            onClick={addTask}
            style={{
              background: '#0284c7',
              color: 'white',
              padding: 13,
              border: 'none',
              borderRadius: 8,
              cursor: 'pointer'
            }}
          >
            + Add Task
          </button>
        </div>
      </div>

      {/* Search and Filters */}
      <div style={{
        background: 'white',
        padding: 22,
        marginTop: 20,
        borderRadius: 15
      }}>
        <h2>🔍 Find Your Tasks</h2>

        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search tasks..."
          style={{
            width: '95%',
            padding: 13,
            border: '1px solid #cbd5e1',
            borderRadius: 8
          }}
        />

        <div style={{
          display: 'flex',
          gap: 10,
          marginTop: 18,
          flexWrap: 'wrap'
        }}>
          {['ALL', 'PENDING', 'COMPLETED'].map(tab => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              style={{
                background: filter === tab ? '#0f172a' : '#e2e8f0',
                color: filter === tab ? 'white' : '#334155',
                padding: 11,
                border: 'none',
                borderRadius: 8,
                cursor: 'pointer'
              }}
            >
              {tab}
            </button>
          ))}

          <button
            onClick={resetTasks}
            style={{
              background: '#fee2e2',
              color: '#dc2626',
              padding: 11,
              border: 'none',
              borderRadius: 8,
              cursor: 'pointer'
            }}
          >
            ↻ Reset
          </button>
        </div>
      </div>

      {/* Task List */}
      <h2 style={{ marginTop: 28 }}>📋 My Workspace</h2>

      {filteredTasks.length === 0 ? (

        <div style={{
          background: 'white',
          padding: 35,
          borderRadius: 15,
          textAlign: 'center'
        }}>
          <h1>📭</h1>
          <h2>No Tasks Found!</h2>
          <p>Try another search or add a new task.</p>
        </div>

      ) : (

        filteredTasks.map(task => (
          <div
            key={task.id}
            style={{
              background: 'white',
              padding: 18,
              marginBottom: 13,
              borderRadius: 13,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 12,
              flexWrap: 'wrap',
              borderLeft: task.completed
                ? '5px solid #16a34a'
                : '5px solid #0284c7'
            }}
          >

            <div>
              <h3 style={{
                margin: 0,
                textDecoration: task.completed ? 'line-through' : 'none',
                color: task.completed ? '#94a3b8' : '#1e293b'
              }}>
                {task.completed ? '✓ ' : '○ '}
                {task.title}
              </h3>

              <p style={{ color: '#64748b', marginBottom: 0 }}>
                {task.category}
              </p>

              {task.completed && (
                <small style={{ color: '#16a34a' }}>
                  Completed
                </small>
              )}
            </div>

            <div style={{
              display: 'flex',
              gap: 8
            }}>
              <button
                onClick={() => toggleTask(task.id)}
                style={{
                  background: '#dbeafe',
                  color: '#1d4ed8',
                  padding: 10,
                  border: 'none',
                  borderRadius: 8,
                  cursor: 'pointer'
                }}
              >
                {task.completed ? 'Undo' : 'Complete'}
              </button>

              <button
                onClick={() => deleteTask(task.id)}
                style={{
                  background: '#fee2e2',
                  color: '#dc2626',
                  padding: 10,
                  border: 'none',
                  borderRadius: 8,
                  cursor: 'pointer'
                }}
              >
                Delete
              </button>
            </div>

          </div>
        ))
      )}

      <p style={{
        textAlign: 'center',
        color: '#64748b',
        marginTop: 30
      }}>
        TASKFORGE © 2026 | Make Every Day Count 🚀
      </p>

    </div>
  );
};