import React, { useState, useEffect } from 'react';

export const Mod06_StudentWorkspace: React.FC = () => {

  const [time, setTime] = useState(300);
  const [isRunning, setIsRunning] = useState(false);
  const [cleanups, setCleanups] = useState(0);

  // Timer Effect
  useEffect(() => {

    if (!isRunning || time === 0) return;

    const timer = setInterval(() => {
      setTime(prev => Math.max(prev - 1, 0));
    }, 1000);

    // Cleanup
    return () => {
      clearInterval(timer);
      setCleanups(prev => prev + 1);
    };

  }, [isRunning, time === 0]);

  // Update browser tab title
  useEffect(() => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;

    document.title =
      `Exam Timer ${minutes}:${String(seconds).padStart(2, '0')}`;

    return () => {
      document.title = 'React Workshop';
    };

  }, [time]);

  // Reset timer
  const resetTimer = () => {
    setIsRunning(false);
    setTime(300);
  };

  const minutes = Math.floor(time / 60);
  const seconds = time % 60;

  return (
    <div style={{
      background: '#0f172a',
      minHeight: '100vh',
      padding: 25,
      fontFamily: 'Arial',
      color: 'white',
      textAlign: 'center'
    }}>

      {/* Header */}
      <div style={{
        background: '#1e293b',
        padding: 25,
        borderRadius: 18
      }}>
        <h1 style={{ color: '#38bdf8' }}>
          🎓 EXAM COUNTDOWN
        </h1>
        <p>Stay Focused. Beat the Clock.</p>
      </div>

      {/* Timer */}
      <div style={{
        background: '#1e293b',
        maxWidth: 450,
        margin: '35px auto',
        padding: 35,
        borderRadius: 20,
        border: '2px solid #334155'
      }}>

        <h2 style={{ color: '#94a3b8' }}>
          ⏳ Remaining Time
        </h2>

        <h1 style={{
          fontSize: 75,
          color: time === 0 ? '#ef4444' : '#38bdf8',
          margin: '25px 0'
        }}>
          {String(minutes).padStart(2, '0')}:
          {String(seconds).padStart(2, '0')}
        </h1>

        <p style={{
          color: time === 0 ? '#ef4444' : '#22c55e'
        }}>
          {time === 0
            ? '⏰ Time is Up!'
            : isRunning
              ? '🟢 Timer Running'
              : '⏸ Timer Paused'}
        </p>

        {/* Controls */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: 12,
          flexWrap: 'wrap',
          marginTop: 25
        }}>

          <button
            onClick={() => setIsRunning(true)}
            disabled={isRunning || time === 0}
            style={{
              background: '#16a34a',
              color: 'white',
              padding: 13,
              border: 'none',
              borderRadius: 9,
              cursor: 'pointer'
            }}
          >
            ▶ Start
          </button>

          <button
            onClick={() => setIsRunning(false)}
            disabled={!isRunning}
            style={{
              background: '#ea580c',
              color: 'white',
              padding: 13,
              border: 'none',
              borderRadius: 9,
              cursor: 'pointer'
            }}
          >
            ⏸ Pause
          </button>

          <button
            onClick={resetTimer}
            style={{
              background: '#475569',
              color: 'white',
              padding: 13,
              border: 'none',
              borderRadius: 9,
              cursor: 'pointer'
            }}
          >
            🔄 Reset
          </button>

        </div>
      </div>

      {/* Cleanup Information */}
      <div style={{
        background: '#1e293b',
        maxWidth: 450,
        margin: 'auto',
        padding: 22,
        borderRadius: 15
      }}>
        <h2 style={{ color: '#38bdf8' }}>
          🛠️ Effect Monitor
        </h2>

        <h1 style={{ fontSize: 40 }}>
          {cleanups}
        </h1>

        <p style={{ color: '#94a3b8' }}>
          Cleanups Executed
        </p>

        <p style={{ color: '#22c55e' }}>
          ✓ Previous intervals are cleared
        </p>
      </div>

      <p style={{
        color: '#64748b',
        marginTop: 35
      }}>
        EXAM COUNTDOWN | React useEffect Lab
      </p>

    </div>
  );
};