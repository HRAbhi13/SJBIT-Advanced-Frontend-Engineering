import React, { useState } from 'react';

interface FormValues {
  name: string;
  email: string;
  phone: string;
  event: string;
  tickets: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  tickets?: string;
}

const initialValues: FormValues = {
  name: '',
  email: '',
  phone: '',
  event: 'Campus Music Night',
  tickets: '1'
};

// PURE VALIDATION FUNCTION
const validateForm = (values: FormValues): FormErrors => {
  const errors: FormErrors = {};

  if (values.name.trim().length < 3) {
    errors.name = 'Name must contain at least 3 characters.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(values.email.trim())) {
    errors.email = 'Enter a valid email address.';
  }

  if (!/^[6-9]\d{9}$/.test(values.phone.trim())) {
    errors.phone = 'Enter a valid 10-digit mobile number.';
  }

  const quantity = Number(values.tickets);

  if (
    !values.tickets.trim() ||
    !Number.isInteger(quantity) ||
    quantity < 1 ||
    quantity > 5
  ) {
    errors.tickets = 'Select between 1 and 5 tickets.';
  }

  return errors;
};

const eventPrices: Record<string, number> = {
  'Campus Music Night': 299,
  'Tech Fest 2026': 199,
  'Stand-up Comedy': 249,
  'Dance Festival': 349
};

export const Mod08_StudentWorkspace: React.FC = () => {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [booked, setBooked] = useState(false);

  // SHARED CHANGE HANDLER
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    const updated = { ...values, [name]: value };

    setValues(updated);
    setErrors(validateForm(updated));
    setBooked(false);
  };

  // TOUCHED STATE
  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setTouched(prev => ({
      ...prev,
      [e.target.name]: true
    }));
  };

  // FORM SUBMISSION
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const validationErrors = validateForm(values);

    setErrors(validationErrors);

    setTouched({
      name: true,
      email: true,
      phone: true,
      tickets: true
    });

    if (Object.keys(validationErrors).length === 0) {
      setBooked(true);
    }
  };

  // RESET
  const resetForm = () => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
    setBooked(false);
  };

  const showError = (field: keyof FormErrors) =>
    touched[field] && errors[field];

  const total = eventPrices[values.event] * Number(values.tickets);

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: 12,
    marginTop: 8,
    marginBottom: 5,
    border: '1px solid #d4d4d8',
    borderRadius: 9,
    boxSizing: 'border-box',
    fontSize: 15
  };

  const errorStyle: React.CSSProperties = {
    color: '#dc2626',
    fontSize: 13,
    marginTop: 4
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: '#fff7ed',
      padding: 25,
      fontFamily: 'Arial'
    }}>

      {/* HEADER */}
      <div style={{
        background: '#7c2d12',
        color: 'white',
        padding: 25,
        borderRadius: 18,
        textAlign: 'center'
      }}>
        <h1>🎟️ EVENTIFY</h1>
        <h3>Your Next Experience Starts Here!</h3>
        <p>Discover Events. Book Tickets. Make Memories.</p>
      </div>

      <div style={{
        display: 'flex',
        justifyContent: 'center',
        flexWrap: 'wrap',
        gap: 25,
        marginTop: 30
      }}>

        {/* BOOKING FORM */}
        <div style={{
          background: 'white',
          padding: 25,
          borderRadius: 18,
          width: 370,
          maxWidth: '100%',
          boxSizing: 'border-box',
          boxShadow: '0 5px 15px #0001'
        }}>

          <h2 style={{ color: '#9a3412' }}>
            📝 Register for an Event
          </h2>

          <form onSubmit={handleSubmit} noValidate>

            <label><b>Full Name</b></label>
            <input
              style={inputStyle}
              name="name"
              placeholder="Enter your name"
              value={values.name}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {showError('name') && (
              <p style={errorStyle}>⚠ {errors.name}</p>
            )}

            <label><b>Email Address</b></label>
            <input
              style={inputStyle}
              name="email"
              placeholder="you@example.com"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {showError('email') && (
              <p style={errorStyle}>⚠ {errors.email}</p>
            )}

            <label><b>Mobile Number</b></label>
            <input
              style={inputStyle}
              name="phone"
              placeholder="10-digit mobile number"
              value={values.phone}
              onChange={handleChange}
              onBlur={handleBlur}
              maxLength={10}
            />
            {showError('phone') && (
              <p style={errorStyle}>⚠ {errors.phone}</p>
            )}

            <label><b>Select Event</b></label>
            <select
              style={inputStyle}
              name="event"
              value={values.event}
              onChange={handleChange}
            >
              <option>Campus Music Night</option>
              <option>Tech Fest 2026</option>
              <option>Stand-up Comedy</option>
              <option>Dance Festival</option>
            </select>

            <label><b>Number of Tickets</b></label>
            <input
              style={inputStyle}
              type="number"
              name="tickets"
              min="1"
              max="5"
              value={values.tickets}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {showError('tickets') && (
              <p style={errorStyle}>⚠ {errors.tickets}</p>
            )}

            <button
              type="submit"
              style={{
                width: '100%',
                padding: 14,
                marginTop: 20,
                background: '#ea580c',
                color: 'white',
                border: 'none',
                borderRadius: 10,
                fontSize: 16,
                fontWeight: 'bold',
                cursor: 'pointer'
              }}
            >
              🎫 Validate & Book Tickets
            </button>

            <button
              type="button"
              onClick={resetForm}
              style={{
                width: '100%',
                padding: 12,
                marginTop: 10,
                background: '#e5e7eb',
                border: 'none',
                borderRadius: 10,
                cursor: 'pointer'
              }}
            >
              Reset Form
            </button>

          </form>
        </div>

        {/* LIVE TICKET PREVIEW */}
        <div style={{
          width: 290,
          maxWidth: '100%',
          background: '#431407',
          color: 'white',
          padding: 25,
          borderRadius: 18,
          alignSelf: 'flex-start'
        }}>

          <h2>🎫 Your Ticket</h2>

          <div style={{
            background: '#fff7ed',
            color: '#431407',
            padding: 18,
            borderRadius: 12,
            marginTop: 20
          }}>
            <p>EVENT</p>
            <h2>{values.event}</h2>

            <hr />

            <p>ATTENDEE</p>
            <h3>{values.name.trim() || 'Your Name'}</h3>

            <p>TICKETS</p>
            <h3>{values.tickets || '0'}</h3>

            <hr />

            <p>TOTAL PRICE</p>
            <h1>₹{total || 0}</h1>
          </div>

          <p style={{
            textAlign: 'center',
            color: '#fed7aa',
            marginTop: 20
          }}>
            ✨ Experience Something Amazing!
          </p>

        </div>
      </div>

      {/* SUCCESS MESSAGE */}
      {booked && (
        <div style={{
          background: '#dcfce7',
          color: '#166534',
          padding: 25,
          maxWidth: 650,
          margin: '30px auto',
          borderRadius: 18,
          textAlign: 'center',
          border: '2px solid #86efac'
        }}>
          <h1>🎉 Booking Confirmed!</h1>
          <h2>Welcome, {values.name}!</h2>
          <p>Your registration details passed validation.</p>
          <h3>{values.event}</h3>
          <h2>{values.tickets} Ticket(s) — ₹{total}</h2>
          <p>Demo confirmation only. No actual tickets were issued.</p>
        </div>
      )}

    </div>
  );
};