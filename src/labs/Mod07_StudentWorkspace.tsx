import React, { useState } from 'react';

type BookingForm = {
  owner: string;
  vehicle: string;
  registration: string;
  service: string;
  date: string;
  time: string;
  pickup: boolean;
  notes: string;
};

export const Mod07_StudentWorkspace: React.FC = () => {

  const initialForm: BookingForm = {
    owner: '',
    vehicle: '',
    registration: '',
    service: 'Full Service',
    date: '',
    time: '10:00 AM',
    pickup: false,
    notes: ''
  };

  const [form, setForm] = useState<BookingForm>(initialForm);
  const [bookings, setBookings] = useState<BookingForm[]>([]);
  const [message, setMessage] = useState('');

  // One handler for all form inputs
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;

    setForm(prev => ({
      ...prev,
      [name]: type === 'checkbox'
        ? (e.target as HTMLInputElement).checked
        : value
    }));

    setMessage('');
  };

  // Submit booking
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setBookings(prev => [...prev, form]);
    setMessage('✅ Your service appointment has been booked!');
    setForm(initialForm);
  };

  // Reset form
  const resetForm = () => {
    setForm(initialForm);
    setMessage('');
  };

  const servicePrices: Record<string, number> = {
    'Full Service': 2500,
    'Oil Change': 1200,
    'Engine Checkup': 800,
    'Car Wash': 400,
    'Brake Inspection': 1000
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: 12,
    marginTop: 8,
    marginBottom: 18,
    border: '1px solid #475569',
    borderRadius: 8,
    boxSizing: 'border-box',
    background: '#1e293b',
    color: 'white',
    fontSize: 14
  };

  return (
    <div style={{
      background: '#0f172a',
      minHeight: '100vh',
      padding: 25,
      fontFamily: 'Arial',
      color: 'white'
    }}>

      {/* Header */}
      <div style={{
        background: '#dc2626',
        padding: 25,
        borderRadius: 18
      }}>
        <h1>🚗 DRIVEX</h1>
        <h3>Premium Vehicle Care & Service</h3>
        <p>Book Today. Drive Better Tomorrow.</p>
      </div>

      {/* Main Layout */}
      <div style={{
        display: 'flex',
        gap: 25,
        flexWrap: 'wrap',
        marginTop: 25
      }}>

        {/* Form */}
        <div style={{
          background: '#1e293b',
          padding: 25,
          borderRadius: 16,
          flex: 2,
          minWidth: 280
        }}>

          <h2 style={{ color: '#f87171' }}>
            🔧 Book a Service
          </h2>

          <form onSubmit={handleSubmit}>

            <label>Vehicle Owner</label>
            <input
              style={inputStyle}
              name="owner"
              value={form.owner}
              onChange={handleChange}
              placeholder="Enter owner name"
              required
            />

            <label>Vehicle Model</label>
            <input
              style={inputStyle}
              name="vehicle"
              value={form.vehicle}
              onChange={handleChange}
              placeholder="Example: Hyundai Creta"
              required
            />

            <label>Registration Number</label>
            <input
              style={inputStyle}
              name="registration"
              value={form.registration}
              onChange={handleChange}
              placeholder="KA 01 AB 1234"
              required
            />

            <label>Select Service</label>
            <select
              style={inputStyle}
              name="service"
              value={form.service}
              onChange={handleChange}
            >
              <option>Full Service</option>
              <option>Oil Change</option>
              <option>Engine Checkup</option>
              <option>Car Wash</option>
              <option>Brake Inspection</option>
            </select>

            <label>Appointment Date</label>
            <input
              style={inputStyle}
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              required
            />

            <label>Preferred Time</label>
            <select
              style={inputStyle}
              name="time"
              value={form.time}
              onChange={handleChange}
            >
              <option>10:00 AM</option>
              <option>12:00 PM</option>
              <option>02:00 PM</option>
              <option>04:00 PM</option>
            </select>

            <label>Additional Instructions</label>
            <textarea
              style={inputStyle}
              name="notes"
              value={form.notes}
              onChange={handleChange}
              placeholder="Describe any vehicle issues..."
              rows={3}
            />

            {/* Checkbox */}
            <div style={{
              background: '#334155',
              padding: 15,
              borderRadius: 10,
              marginBottom: 20
            }}>
              <input
                type="checkbox"
                name="pickup"
                checked={form.pickup}
                onChange={handleChange}
              />

              <label style={{ marginLeft: 10 }}>
                🚘 Request doorstep vehicle pickup
              </label>
            </div>

            <div style={{
              display: 'flex',
              gap: 10
            }}>
              <button
                type="submit"
                style={{
                  flex: 1,
                  background: '#dc2626',
                  color: 'white',
                  padding: 13,
                  border: 'none',
                  borderRadius: 8,
                  cursor: 'pointer'
                }}
              >
                Confirm Booking
              </button>

              <button
                type="button"
                onClick={resetForm}
                style={{
                  background: '#475569',
                  color: 'white',
                  padding: 13,
                  border: 'none',
                  borderRadius: 8,
                  cursor: 'pointer'
                }}
              >
                Reset
              </button>
            </div>

          </form>
        </div>

        {/* Live Preview */}
        <div style={{
          background: '#1e293b',
          padding: 25,
          borderRadius: 16,
          flex: 1,
          minWidth: 230,
          height: 'fit-content'
        }}>

          <h2 style={{ color: '#f87171' }}>
            📋 Booking Preview
          </h2>

          <h3>{form.vehicle || 'Your Vehicle'}</h3>

          <p>Owner: {form.owner || 'Not entered'}</p>
          <p>Registration: {form.registration || 'Not entered'}</p>
          <p>Service: {form.service}</p>
          <p>Date: {form.date || 'Not selected'}</p>
          <p>Time: {form.time}</p>

          <p>
            Pickup: {form.pickup ? 'Yes' : 'No'}
          </p>

          <hr style={{ borderColor: '#475569' }} />

          <p style={{ color: '#94a3b8' }}>Estimated Service Cost</p>

          <h1 style={{ color: '#f87171' }}>
            ₹{servicePrices[form.service]}
          </h1>

          <p style={{
            fontSize: 12,
            color: '#94a3b8'
          }}>
            Final cost may vary after vehicle inspection.
          </p>

        </div>

      </div>

      {/* Live State */}
      <div style={{
        background: '#020617',
        padding: 22,
        borderRadius: 15,
        marginTop: 25,
        border: '1px solid #334155'
      }}>
        <h2 style={{ color: '#f87171' }}>
          ⚡ Live React Form State
        </h2>

        <pre style={{
          whiteSpace: 'pre-wrap',
          overflowWrap: 'anywhere',
          color: '#4ade80',
          fontSize: 13
        }}>
          {JSON.stringify(form, null, 2)}
        </pre>
      </div>

      {/* Success Message */}
      {message && (
        <div style={{
          background: '#14532d',
          color: '#bbf7d0',
          padding: 18,
          borderRadius: 12,
          marginTop: 20
        }}>
          <h3>{message}</h3>
        </div>
      )}

      {/* Booking History */}
      <div style={{
        background: '#1e293b',
        padding: 22,
        borderRadius: 15,
        marginTop: 25
      }}>
        <h2 style={{ color: '#f87171' }}>
          📚 Service Booking History ({bookings.length})
        </h2>

        {bookings.length === 0 ? (
          <p>No service bookings yet.</p>
        ) : (
          bookings.map((booking, index) => (
            <div
              key={index}
              style={{
                background: '#334155',
                padding: 15,
                borderRadius: 10,
                marginBottom: 12
              }}
            >
              <h3>🚗 {booking.vehicle}</h3>
              <p>Owner: {booking.owner}</p>
              <p>Registration: {booking.registration}</p>
              <p>Service: {booking.service}</p>
              <p>Date: {booking.date} | {booking.time}</p>
            </div>
          ))
        )}
      </div>

      <p style={{
        textAlign: 'center',
        color: '#64748b',
        marginTop: 30
      }}>
        DRIVEX © 2026 | ENGINEERED FOR EVERY JOURNEY
      </p>

    </div>
  );
};