import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import api from '../services/api';

// Use Stripe publishable key
const stripePromise = loadStripe('pk_test_51ThRhgPuX8lXpwFBkMPnt7X1rt0GMnWWBLUQzFfLVlZMPZZqseTzyw03EfFVLA2YgLMJJ2gbh1AKb4R47ybAyU0e00ouVrK92b');

const CheckoutForm = ({ reservationId, clientSecret }) => {
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();
  const [error, setError] = useState(null);
  const [processing, setProcessing] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!stripe || !elements) return;

    setProcessing(true);

    const card = elements.getElement(CardElement);
    const { error: stripeError, paymentMethod } = await stripe.createPaymentMethod({
      type: 'card',
      card: card,
    });

    if (stripeError) {
      setError(stripeError.message);
      setProcessing(false);
      return;
    }

    // Since we don't have a real active Stripe server intent in this mock setup,
    // we will simulate the backend confirmation call.
    try {
      const response = await api.post('/payments/confirm', {
        reservation_id: reservationId,
        user_email: 'test@example.com' // Simulated logged-in user email
      });
      
      // Pass the email preview URL to the confirmation screen
      navigate('/confirmation', { state: { emailPreview: response.data.emailPreview } });
    } catch (err) {
      setError('Payment confirmation failed on server.');
      setProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ background: 'rgba(30, 41, 59, 0.7)', padding: '2rem', borderRadius: '15px' }}>
      <h2 style={{ marginBottom: '1.5rem' }}>Complete Payment</h2>
      <p style={{ marginBottom: '1.5rem', color: '#cbd5e1' }}>Reservation Fee: <strong>$10.00</strong></p>
      
      <div style={{ padding: '1rem', background: 'white', borderRadius: '8px', marginBottom: '1.5rem' }}>
        <CardElement options={{ style: { base: { fontSize: '16px', color: '#32325d', '::placeholder': { color: '#aab7c4' } } } }} />
      </div>

      {error && <div style={{ color: '#ef4444', marginBottom: '1rem' }}>{error}</div>}
      
      <button type="submit" disabled={!stripe || processing} className="btn" style={{ width: '100%' }}>
        {processing ? 'Processing...' : 'Pay $10.00 & Confirm Booking'}
      </button>
    </form>
  );
};

const Checkout = () => {
  const { reservationId } = useParams();
  const [clientSecret, setClientSecret] = useState('');

  useEffect(() => {
    // Create PaymentIntent as soon as the page loads
    api.post('/payments/create-payment-intent', { amount: 1000 })
      .then(res => setClientSecret(res.data.clientSecret))
      .catch(err => console.error("Stripe Intent Error", err));
  }, []);

  return (
    <div className="container" style={{ paddingTop: '4rem', maxWidth: '600px' }}>
      <h1>Secure <span className="gradient-text">Checkout</span></h1>
      <p style={{ marginBottom: '2rem' }}>Finalize your reservation.</p>
      
      {clientSecret ? (
        <Elements stripe={stripePromise} options={{ clientSecret }}>
          <CheckoutForm reservationId={reservationId} clientSecret={clientSecret} />
        </Elements>
      ) : (
        <div className="loader">Initializing secure payment...</div>
      )}
    </div>
  );
};

export default Checkout;
