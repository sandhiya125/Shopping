import React, { useState, useEffect } from 'react';

function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem('cart')) || [];
    setCartItems(savedCart);
  }, []);

  const removeItem = (index) => {
    const updatedCart = cartItems.filter((_, i) => i !== index);
    setCartItems(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  };

  const totalAmount = cartItems.reduce(
    (sum, item) => sum + Number(item.price) * (item.quantity || 1),
    0
  );

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (cartItems.length === 0) return alert('Your cart is empty!');
    setLoading(true);

    try {
        const API_URL = "https://" + "shop-backend-snowy-mu.vercel.app";
        const response = await fetch(`${API_URL}/api/orders`, {
        
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName,
          phone,
          address,
          items: cartItems,
          totalAmount,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        alert(`Order Placed Successfully! Order ID: ${data.orderId}`);
        localStorage.removeItem('cart');
        setCartItems([]);
        window.location.href = '/order-track';
      } else {
        alert(data.message || 'Order failed');
      }
    } catch (error) {
      alert('Server error while placing order.');
    } finally {
      setLoading(false);
    }
  };

  const styles = {
    page: { backgroundColor: '#fdf2f8', minHeight: '90vh', padding: '40px 15px', fontFamily: 'sans-serif' },
    container: { maxWidth: '650px', margin: '0 auto', backgroundColor: '#fff', padding: '30px', borderRadius: '14px', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' },
    heading: { fontSize: '24px', fontWeight: '700', marginBottom: '20px', color: '#111827', borderBottom: '2px solid #f3f4f6', paddingBottom: '12px' },
    itemRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 0', borderBottom: '1px solid #f3f4f6' },
    itemTitle: { fontSize: '16px', fontWeight: '600', color: '#1f2937', margin: 0 },
    itemPrice: { fontSize: '14px', color: '#6b7280', marginTop: '4px' },
    removeBtn: { backgroundColor: '#fee2e2', color: '#dc2626', border: 'none', padding: '6px 12px', borderRadius: '6px', fontWeight: '600', cursor: 'pointer' },
    totalBox: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#faf5ff', padding: '15px 20px', borderRadius: '10px', marginTop: '20px', fontSize: '18px', fontWeight: '700', color: '#701a75' },
    formTitle: { fontSize: '18px', fontWeight: '600', marginTop: '25px', marginBottom: '12px', color: '#111827' },
    input: { width: '100%', padding: '12px', marginBottom: '12px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '14px', boxSizing: 'border-box' },
    orderBtn: { width: '100%', padding: '14px', backgroundColor: '#c026d3', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '16px', fontWeight: '700', cursor: 'pointer', marginTop: '8px' },
    emptyMsg: { textAlign: 'center', padding: '40px 0', color: '#6b7280', fontSize: '16px' }
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h2 style={styles.heading}>Your Shopping Cart</h2>

        {cartItems.length === 0 ? (
          <p style={styles.emptyMsg}>Your cart is empty. Go to Shop and add products!</p>
        ) : (
          <>
            {cartItems.map((item, idx) => (
              <div key={idx} style={styles.itemRow}>
                <div>
                  <p style={styles.itemTitle}>{item.name || item.title}</p>
                  <p style={styles.itemPrice}>₹{item.price} × {item.quantity || 1}</p>
                </div>
                <button onClick={() => removeItem(idx)} style={styles.removeBtn}>
                  Remove
                </button>
              </div>
            ))}

            <div style={styles.totalBox}>
              <span>Total Payable Amount</span>
              <span>₹{totalAmount}</span>
            </div>

            <form onSubmit={handlePlaceOrder}>
              <h4 style={styles.formTitle}>Delivery Details</h4>
              <input
                type="text"
                placeholder="Full Name"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                required
                style={styles.input}
              />
              <input
                type="tel"
                placeholder="Mobile Number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                style={styles.input}
              />
              <textarea
                placeholder="Full Delivery Address (Door No, Street, City, Pincode)"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
                rows="3"
                style={styles.input}
              />

              <button type="submit" disabled={loading} style={styles.orderBtn}>
                {loading ? 'Placing Order...' : `Place Order (₹${totalAmount})`}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

export default Cart;
