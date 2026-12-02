import React, { useState } from 'react';

const CustomButton = ({
  children,
  onPress,
  color = '#00897b',
  disabled = false
}: any) => (
  <button
    onClick={onPress}
    disabled={disabled}
    style={{
      background: color,
      color: 'white',
      padding: '11px 18px',
      border: 'none',
      borderRadius: 10,
      cursor: 'pointer',
      margin: 5
    }}
  >
    {children}
  </button>
);

const TravelCard = ({ children }: any) => (
  <div style={{
    background: 'white',
    padding: 22,
    margin: 15,
    borderRadius: 18,
    boxShadow: '0 5px 15px #0002'
  }}>
    {children}
  </div>
);

export const Mod02_StudentWorkspace: React.FC = () => {
  const [total, setTotal] = useState(0);
  const [discount, setDiscount] = useState(false);

  const addTrip = (price: number) => setTotal(total + price);

  const reset = () => {
    setTotal(0);
    setDiscount(false);
  };

  return (
    <div style={{
      background: '#e0f2f1',
      minHeight: '100vh',
      padding: 25,
      fontFamily: 'Arial',
      textAlign: 'center'
    }}>

      <div style={{
        background: '#004d40',
        color: 'white',
        padding: 25,
        borderRadius: 18
      }}>
        <h1>🌍 TravelMate</h1>
        <p>Explore More. Travel More. Worry Less!</p>
      </div>

      <TravelCard>
        <h2 style={{ color: '#00695c' }}>🚆 Choose Your Journey</h2>

        <CustomButton color="#00897b" onPress={() => addTrip(500)}>
          🚆 Train – ₹500
        </CustomButton>

        <CustomButton color="#ef6c00" onPress={() => addTrip(1200)}>
          🚌 Bus – ₹1200
        </CustomButton>

        <CustomButton color="#6a1b9a" onPress={() => addTrip(2500)}>
          ✈️ Flight – ₹2500
        </CustomButton>
      </TravelCard>

      <TravelCard>
        <h2 style={{ color: '#00695c' }}>🏨 Extra Facilities</h2>

        <CustomButton onPress={() => addTrip(300)}>
          + Hotel Booking ₹300
        </CustomButton>

        <CustomButton onPress={() => addTrip(150)}>
          + Travel Insurance ₹150
        </CustomButton>
      </TravelCard>

      <TravelCard>
        <h2>🎫 Booking Summary</h2>

        <h1 style={{ color: '#00897b' }}>Total: ₹{total}</h1>

        <CustomButton
          color="#e65100"
          onPress={() => setDiscount(true)}
          disabled={discount || total === 0}
        >
          {discount ? '✓ Discount Applied' : 'Apply ₹100 Discount'}
        </CustomButton>

        <h3 style={{ color: 'green' }}>
          Discount: ₹{discount ? 100 : 0}
        </h3>

        <h2>Final Amount: ₹{Math.max(0, total - (discount ? 100 : 0))}</h2>

        <CustomButton color="#c62828" onPress={reset}>
          Reset Booking
        </CustomButton>
      </TravelCard>

    </div>
  );
};