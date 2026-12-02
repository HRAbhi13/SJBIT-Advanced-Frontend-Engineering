import React, { useState } from 'react';

interface Destination {
  id: number;
  name: string;
  country: string;
  emoji: string;
  days: number;
  cost: number;
}

const destinations: Destination[] = [
  { id: 1, name: 'Goa', country: 'India', emoji: '🏖️', days: 3, cost: 5000 },
  { id: 2, name: 'Manali', country: 'India', emoji: '🏔️', days: 4, cost: 8000 },
  { id: 3, name: 'Jaipur', country: 'India', emoji: '🏰', days: 2, cost: 4000 },
  { id: 4, name: 'Bali', country: 'Indonesia', emoji: '🌴', days: 5, cost: 15000 },
  { id: 5, name: 'Dubai', country: 'UAE', emoji: '🌆', days: 3, cost: 18000 },
  { id: 6, name: 'Sirsi', country: 'India', emoji: '🌿', days: 2, cost: 3500 }
];

// SIBLING A: DESTINATION EXPLORER
interface ExplorerProps {
  selected: Destination[];
  onToggle: (place: Destination) => void;
}

const DestinationExplorer: React.FC<ExplorerProps> = ({
  selected,
  onToggle
}) => {
  return (
    <div style={{
      background: 'white',
      padding: 22,
      borderRadius: 18,
      flex: 1,
      minWidth: 280,
      boxShadow: '0 4px 15px #0001'
    }}>
      <h2 style={{ color: '#0f766e' }}>🧭 Explore Destinations</h2>
      <p style={{ color: '#64748b' }}>
        Select the places you want to visit.
      </p>

      {destinations.map(place => {
        const added = selected.some(item => item.id === place.id);

        return (
          <div key={place.id} style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            background: '#f0fdfa',
            padding: 13,
            marginBottom: 12,
            borderRadius: 12,
            gap: 8
          }}>
            <div>
              <h3 style={{ margin: 3 }}>
                {place.emoji} {place.name}
              </h3>
              <small>{place.country} · {place.days} days</small>
              <p style={{ margin: '5px 0', color: '#0f766e' }}>
                ₹{place.cost.toLocaleString('en-IN')}
              </p>
            </div>

            <button
              onClick={() => onToggle(place)}
              style={{
                background: added ? '#dc2626' : '#0d9488',
                color: 'white',
                border: 'none',
                padding: '10px 12px',
                borderRadius: 9,
                cursor: 'pointer'
              }}
            >
              {added ? 'Remove' : '+ Add'}
            </button>
          </div>
        );
      })}
    </div>
  );
};

// SIBLING B: TRIP SUMMARY
interface SummaryProps {
  selected: Destination[];
  onRemove: (id: number) => void;
  onClear: () => void;
}

const TripSummary: React.FC<SummaryProps> = ({
  selected,
  onRemove,
  onClear
}) => {
  const totalCost = selected.reduce(
    (sum, place) => sum + place.cost, 0
  );

  const totalDays = selected.reduce(
    (sum, place) => sum + place.days, 0
  );

  return (
    <div style={{
      background: '#134e4a',
      color: 'white',
      padding: 22,
      borderRadius: 18,
      flex: 1,
      minWidth: 280
    }}>
      <h2>🧳 Your Travel Plan</h2>
      <p style={{ color: '#99f6e4' }}>
        Updated instantly from Destination Explorer.
      </p>

      <div style={{
        display: 'flex',
        gap: 10,
        margin: '20px 0'
      }}>
        <div style={{
          background: '#0f766e',
          padding: 15,
          borderRadius: 12,
          flex: 1,
          textAlign: 'center'
        }}>
          <h2>{selected.length}</h2>
          <small>Places</small>
        </div>

        <div style={{
          background: '#0f766e',
          padding: 15,
          borderRadius: 12,
          flex: 1,
          textAlign: 'center'
        }}>
          <h2>{totalDays}</h2>
          <small>Travel Days</small>
        </div>
      </div>

      <h3>📍 Selected Destinations</h3>

      {selected.length === 0 ? (
        <p style={{
          background: '#115e59',
          padding: 20,
          borderRadius: 10,
          textAlign: 'center'
        }}>
          No destinations selected yet!
        </p>
      ) : (
        selected.map(place => (
          <div key={place.id} style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            background: '#115e59',
            padding: 12,
            marginBottom: 10,
            borderRadius: 10
          }}>
            <span>{place.emoji} {place.name}</span>

            <button
              onClick={() => onRemove(place.id)}
              style={{
                background: '#f87171',
                color: 'white',
                border: 'none',
                padding: 7,
                borderRadius: 7,
                cursor: 'pointer'
              }}
            >
              ✕
            </button>
          </div>
        ))
      )}

      <hr style={{ borderColor: '#5eead4', margin: '20px 0' }} />

      <p style={{ color: '#99f6e4' }}>ESTIMATED TRIP BUDGET</p>

      <h1 style={{ fontSize: 32 }}>
        ₹{totalCost.toLocaleString('en-IN')}
      </h1>

      <button
        onClick={onClear}
        disabled={selected.length === 0}
        style={{
          width: '100%',
          padding: 13,
          background: selected.length === 0 ? '#64748b' : '#f97316',
          color: 'white',
          border: 'none',
          borderRadius: 10,
          cursor: selected.length === 0 ? 'not-allowed' : 'pointer',
          fontWeight: 'bold'
        }}
      >
        🗑️ Clear Entire Trip
      </button>
    </div>
  );
};

// PARENT COMPONENT: SINGLE SOURCE OF TRUTH
export const Mod09_StudentWorkspace: React.FC = () => {
  const [selected, setSelected] = useState<Destination[]>([]);

  const toggleDestination = (place: Destination) => {
    setSelected(prev =>
      prev.some(item => item.id === place.id)
        ? prev.filter(item => item.id !== place.id)
        : [...prev, place]
    );
  };

  const removeDestination = (id: number) => {
    setSelected(prev => prev.filter(place => place.id !== id));
  };

  const clearTrip = () => {
    setSelected([]);
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: '#ccfbf1',
      padding: 25,
      fontFamily: 'Arial'
    }}>

      <div style={{
        background: '#042f2e',
        color: 'white',
        padding: 25,
        borderRadius: 18,
        textAlign: 'center'
      }}>
        <h1>🌍 TRIPSYNC</h1>
        <h3>Plan Your Journey, Your Way!</h3>
        <p>Explore Places · Build Itineraries · Track Budgets</p>
      </div>

      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 22,
        marginTop: 28,
        alignItems: 'flex-start'
      }}>
        <DestinationExplorer
          selected={selected}
          onToggle={toggleDestination}
        />

        <TripSummary
          selected={selected}
          onRemove={removeDestination}
          onClear={clearTrip}
        />
      </div>

      <div style={{
        textAlign: 'center',
        marginTop: 25,
        color: '#115e59'
      }}>
        <b>✨ One Parent State. Two Synchronized Components.</b>
      </div>

    </div>
  );
};