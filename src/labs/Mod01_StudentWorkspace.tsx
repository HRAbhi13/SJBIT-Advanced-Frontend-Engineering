import React, { useState } from 'react';

// 1. Product data
const products = [
  { id: 1, name: 'Masala Dosa', price: 50, emoji: '🥞' },
  { id: 2, name: 'Veg Biryani', price: 80, emoji: '🍛' },
  { id: 3, name: 'Veg Sandwich', price: 60, emoji: '🥪' },
  { id: 4, name: 'Cold Coffee', price: 40, emoji: '🥤' }
];

// 2. Reusable ProductCard component
interface ProductCardProps {
  product: {
    id: number;
    name: string;
    price: number;
    emoji: string;
  };
  onAdd: (id: number) => void;
  children: React.ReactNode;
}

const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAdd,
  children
}) => {
  return (
    <div style={{
      border: '1px solid #ddd',
      borderRadius: '12px',
      padding: '20px',
      width: '200px',
      textAlign: 'center',
      backgroundColor: 'white'
    }}>
      <div style={{ fontSize: '40px' }}>{product.emoji}</div>

      <h3>{product.name}</h3>

      <h2>₹{product.price}</h2>

      {children}

      <button
        onClick={() => onAdd(product.id)}
        style={{
          backgroundColor: '#16a34a',
          color: 'white',
          padding: '10px 15px',
          border: 'none',
          borderRadius: '6px',
          cursor: 'pointer'
        }}
      >
        + Add to Cart
      </button>
    </div>
  );
};

// 3. Main application
export const Mod01_StudentWorkspace: React.FC = () => {

  const [cart, setCart] = useState<Record<number, number>>({});

  // Add item
  const addToCart = (id: number) => {
    setCart(prev => ({
      ...prev,
      [id]: (prev[id] || 0) + 1
    }));
  };

  // Increase quantity
  const increaseQuantity = (id: number) => {
    addToCart(id);
  };

  // Decrease quantity
  const decreaseQuantity = (id: number) => {
    setCart(prev => {
      const updated = { ...prev };

      if (updated[id] > 1) {
        updated[id]--;
      } else {
        delete updated[id];
      }

      return updated;
    });
  };

  // Calculate total items
  const totalItems = Object.values(cart).reduce(
    (sum, quantity) => sum + quantity,
    0
  );

  // Calculate total price
  const totalPrice = products.reduce(
    (sum, product) =>
      sum + product.price * (cart[product.id] || 0),
    0
  );

  // Student discount
  const discount = totalPrice * 0.10;

  const finalTotal = totalPrice - discount;

  return (
    <div style={{
      padding: '25px',
      backgroundColor: '#f1f5f9',
      minHeight: '100vh',
      fontFamily: 'Arial'
    }}>

      <h1 style={{ textAlign: 'center' }}>
        🍽️ SJBIT College Canteen
      </h1>

      <p style={{ textAlign: 'center' }}>
        Delicious Food at Student-Friendly Prices!
      </p>

      {/* 4. Display products using map() */}

      <h2>🍴 Our Menu</h2>

      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '20px',
        justifyContent: 'center'
      }}>

        {products.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            onAdd={addToCart}
          >
            <p style={{ color: 'green' }}>
              ✅ Available Today
            </p>
          </ProductCard>
        ))}

      </div>

      {/* 5. Shopping Cart */}

      <div style={{
        marginTop: '35px',
        padding: '20px',
        backgroundColor: 'white',
        borderRadius: '12px'
      }}>

        <h2>🛒 Your Cart ({totalItems} items)</h2>

        {totalItems === 0 ? (
          <p>Your cart is empty. Add some delicious food!</p>
        ) : (

          products
            .filter(product => cart[product.id] > 0)
            .map(product => (

              <div
                key={product.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  borderBottom: '1px solid #ddd',
                  padding: '12px'
                }}
              >

                <div>
                  <strong>{product.name}</strong>
                  <p>₹{product.price} × {cart[product.id]}</p>
                </div>

                <div>
                  <button onClick={() => decreaseQuantity(product.id)}>
                    -
                  </button>

                  <strong style={{ margin: '0 12px' }}>
                    {cart[product.id]}
                  </strong>

                  <button onClick={() => increaseQuantity(product.id)}>
                    +
                  </button>
                </div>

                <strong>
                  ₹{product.price * cart[product.id]}
                </strong>

              </div>
            ))
        )}

        {/* 6. Bill calculation */}

        <div style={{
          textAlign: 'right',
          marginTop: '20px'
        }}>

          <h3>Total: ₹{totalPrice}</h3>

          <h3 style={{ color: 'green' }}>
            Student Discount (10%): -₹{discount.toFixed(2)}
          </h3>

          <h2>
            Final Amount: ₹{finalTotal.toFixed(2)}
          </h2>

        </div>

      </div>

      <p style={{
        textAlign: 'center',
        marginTop: '25px',
        color: '#64748b'
      }}>
        Made with ❤️ for SJBIT Students
      </p>

    </div>
  );
};