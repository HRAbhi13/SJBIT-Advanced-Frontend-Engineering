import React, { useState } from 'react';

const movies = [
  { id: 1, name: 'Avengers', genre: 'Action', price: 180, emoji: '🦸' },
  { id: 2, name: 'Interstellar', genre: 'Sci-Fi', price: 200, emoji: '🚀' },
  { id: 3, name: 'Jungle Book', genre: 'Adventure', price: 150, emoji: '🐯' }
];

export const Mod04_StudentWorkspace: React.FC = () => {

  const [selected, setSelected] = useState<number | null>(null);
  const [seats, setSeats] = useState<number[]>([]);
  const [booking, setBooking] = useState(false);
  const [message, setMessage] = useState('Choose a movie to continue.');

  // Parent card event
  const selectMovie = (
    e: React.MouseEvent<HTMLDivElement>,
    id: number
  ) => {
    setSelected(id);
    setSeats([]);
    setBooking(false);
    setMessage('Movie selected! Choose your seats.');
  };

  // Child button event
  const toggleSeat = (
    e: React.MouseEvent<HTMLButtonElement>,
    seat: number
  ) => {
    e.stopPropagation();

    setSeats(prev =>
      prev.includes(seat)
        ? prev.filter(s => s !== seat)
        : [...prev, seat]
    );

    setMessage('Your seat selection has been updated.');
  };

  // Booking event
  const confirmBooking = (
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    e.stopPropagation();

    if (seats.length === 0) {
      setMessage('Please select at least one seat!');
      return;
    }

    setBooking(true);
    setMessage('🎉 Your tickets are booked successfully!');
  };

  const selectedMovie = movies.find(m => m.id === selected);

  const total = selectedMovie
    ? selectedMovie.price * seats.length
    : 0;

  return (
    <div style={{
      background: '#111827',
      minHeight: '100vh',
      padding: 25,
      fontFamily: 'Arial',
      color: 'white'
    }}>

      {/* Header */}
      <div style={{
        background: '#1f2937',
        padding: 25,
        borderRadius: 18,
        borderBottom: '4px solid #f97316'
      }}>
        <h1 style={{ color: '#f97316' }}>🎬 CINEWORLD</h1>
        <p>Your movie. Your seats. Your experience.</p>
      </div>

      {/* Movie Selection */}
      <h2 style={{ marginTop: 30, color: '#fb923c' }}>
        Now Showing
      </h2>

      <div style={{
        display: 'flex',
        gap: 20,
        flexWrap: 'wrap'
      }}>

        {movies.map(movie => (
          <div
            key={movie.id}
            onClick={(e) => selectMovie(e, movie.id)}
            style={{
              background: selected === movie.id ? '#7c2d12' : '#1f2937',
              padding: 22,
              width: 190,
              borderRadius: 15,
              textAlign: 'center',
              cursor: 'pointer',
              border: selected === movie.id
                ? '2px solid #f97316'
                : '2px solid transparent'
            }}
          >
            <h1 style={{ fontSize: 50 }}>{movie.emoji}</h1>

            <h2>{movie.name}</h2>

            <p style={{ color: '#9ca3af' }}>{movie.genre}</p>

            <h3 style={{ color: '#fb923c' }}>
              ₹{movie.price}
            </h3>

            <button
              onClick={(e) => {
                e.stopPropagation();
                selectMovie(
                  e as unknown as React.MouseEvent<HTMLDivElement>,
                  movie.id
                );
              }}
              style={{
                background: '#f97316',
                color: 'white',
                border: 'none',
                padding: 10,
                borderRadius: 8,
                cursor: 'pointer'
              }}
            >
              Select Movie
            </button>
          </div>
        ))}

      </div>

      {/* Seat Selection */}
      {selectedMovie && (
        <div style={{
          background: '#1f2937',
          padding: 25,
          marginTop: 30,
          borderRadius: 18
        }}>

          <h2 style={{ color: '#fb923c' }}>
            🎟️ Select Your Seats
          </h2>

          <p>Movie: {selectedMovie.name}</p>

          <div style={{
            background: '#374151',
            padding: 10,
            textAlign: 'center',
            borderRadius: 8,
            margin: '20px 0'
          }}>
            SCREEN
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 55px)',
            gap: 12,
            justifyContent: 'center'
          }}>

            {Array.from({ length: 12 }, (_, i) => i + 1).map(seat => (
              <button
                key={seat}
                onClick={(e) => toggleSeat(e, seat)}
                disabled={booking}
                style={{
                  background: seats.includes(seat)
                    ? '#f97316'
                    : '#374151',
                  color: 'white',
                  padding: 13,
                  border: 'none',
                  borderRadius: 8,
                  cursor: 'pointer'
                }}
              >
                {seat}
              </button>
            ))}

          </div>

          <p style={{ textAlign: 'center', color: '#9ca3af' }}>
            Orange = Selected | Grey = Available
          </p>

          <hr style={{ borderColor: '#374151', margin: '25px 0' }} />

          <h3>Selected Seats: {seats.join(', ') || 'None'}</h3>

          <h2 style={{ color: '#fb923c' }}>
            Total Amount: ₹{total}
          </h2>

          <button
            onClick={confirmBooking}
            disabled={booking}
            style={{
              background: booking ? '#16a34a' : '#f97316',
              color: 'white',
              padding: 13,
              width: '100%',
              border: 'none',
              borderRadius: 10,
              fontSize: 16,
              cursor: 'pointer'
            }}
          >
            {booking ? '✓ Booking Confirmed' : 'Confirm Booking'}
          </button>

        </div>
      )}

      {/* Status */}
      <div style={{
        background: '#292524',
        padding: 18,
        marginTop: 25,
        borderRadius: 12,
        textAlign: 'center',
        color: '#fdba74'
      }}>
        <h3>Booking Status</h3>
        <p>{message}</p>
      </div>

      <p style={{
        textAlign: 'center',
        color: '#6b7280',
        marginTop: 30
      }}>
        CINEWORLD © 2026 | Enjoy Your Show 🍿
      </p>

    </div>
  );
};