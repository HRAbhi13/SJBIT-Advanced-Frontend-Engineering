import React, { useState } from 'react';

export const Mod03_StudentWorkspace: React.FC = () => {
  const [bus, setBus] = useState({
    passengers: 0,
    capacity: 40,
    busNumber: 'KA 05 AB 1234'
  });

  const [activities, setActivities] = useState<string[]>([
    '🚌 Bus service started!'
  ]);

  const addPassenger = () => {
    setBus(prev => ({
      ...prev,
      passengers: Math.min(prev.passengers + 1, prev.capacity)
    }));

    setActivities(prev => ['👤 One passenger boarded', ...prev]);
  };

  const batchAdd = () => {
    setBus(prev => ({
      ...prev,
      passengers: Math.min(prev.passengers + 3, prev.capacity)
    }));

    setActivities(prev => ['👥 3 passengers boarded together', ...prev]);
  };

  const removePassenger = () => {
    setBus(prev => ({
      ...prev,
      passengers: Math.max(prev.passengers - 1, 0)
    }));

    setActivities(prev => ['🚶 One passenger left the bus', ...prev]);
  };

  const reset = () => {
    setBus(prev => ({ ...prev, passengers: 0 }));
    setActivities(['🔄 Passenger count reset']);
  };

  return (
    <div style={{
      background: '#edf2f7',
      minHeight: '100vh',
      padding: 25,
      fontFamily: 'Arial'
    }}>

      <div style={{
        background: '#172554',
        color: 'white',
        padding: 28,
        borderRadius: 20,
        textAlign: 'center'
      }}>
        <h1>🚌 Smart Bus Tracker</h1>
        <p>College Transport Management System</p>
        <h3>{bus.busNumber}</h3>
      </div>

      <div style={{
        background: 'black',
        maxWidth: 1000,
        margin: '25px auto',
        padding: 27,
        borderRadius: 20,
        textAlign: 'center',
        boxShadow: '0 4px 12px #0002'
      }}>
        <h2 style={{ color: '#172554' }}>Passenger Status</h2>

        <div style={{
          background: '#fff7ed',
          padding: 25,
          borderRadius: 15,
          margin: 15
        }}>
          <h1 style={{ fontSize: 55, color: '#ea580c' }}>
            {bus.passengers}
          </h1>
          <h3>Passengers Onboard</h3>
          <p>Maximum Capacity: {bus.capacity}</p>
        </div>

        <p style={{ color: '#ea580c', fontWeight: 'bold' }}>
          Available Seats: {bus.capacity - bus.passengers}
        </p>

        <button
          onClick={addPassenger}
          disabled={bus.passengers === bus.capacity}
          style={{
            background: '#16a34a',
            color: 'white',
            padding: 12,
            border: 'none',
            borderRadius: 9,
            margin: 5,
            cursor: 'pointer'
          }}>
          + Add Passenger
        </button>

        <button
          onClick={batchAdd}
          disabled={bus.passengers === bus.capacity}
          style={{
            background: '#2563eb',
            color: 'white',
            padding: 12,
            border: 'none',
            borderRadius: 9,
            margin: 5,
            cursor: 'pointer'
          }}>
          +3 Batch Entry
        </button>

        <button
          onClick={removePassenger}
          disabled={bus.passengers === 0}
          style={{
            background: '#ea580c',
            color: 'white',
            padding: 12,
            border: 'none',
            borderRadius: 9,
            margin: 5,
            cursor: 'pointer'
          }}>
          - Remove Passenger
        </button>
      </div>

      <div style={{
        background: 'white',
        maxWidth: 450,
        margin: 'auto',
        padding: 22,
        borderRadius: 18
      }}>
        <h2 style={{ color: '#172554' }}>📋 Boarding Activity</h2>

        {activities.map((item, index) => (
          <p key={index} style={{
            background: '#eff6ff',
            padding: 12,
            borderRadius: 8
          }}>
            {item}
          </p>
        ))}

        <button
          onClick={reset}
          style={{
            background: '#dc2626',
            color: 'white',
            padding: 12,
            border: 'none',
            borderRadius: 9,
            cursor: 'pointer'
          }}>
          🔄 Reset Bus
        </button>
      </div>

    </div>
  );
};