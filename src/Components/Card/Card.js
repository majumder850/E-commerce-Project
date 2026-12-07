import React, { useEffect, useState } from 'react';
import { Alert, Button, Card as BootstrapCard, Col, Container, Form, Row, Spinner } from 'react-bootstrap';
import api from '../../services/api';

const emptyAddress = {
  street: '',
  city: '',
  state: '',
  zipCode: '',
  country: 'India'
};

export default function Card() {
  const storedUser = window.sessionStorage.getItem('UserData');
  const user = storedUser ? JSON.parse(storedUser) : null;
  const userId = user?._id;

  const [cart, setCart] = useState({ items: [] });
  const [address, setAddress] = useState(emptyAddress);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const loadCart = async () => {
    if (!userId) {
      setError('Your login session is incomplete. Please log in again.');
      setLoading(false);
      return;
    }
    try {
      const response = await api.get(`/cart/${userId}`);
      setCart(response.data.data.cart || { items: [] });
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to load your cart.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCart();
  }, [userId]);

  const updateQuantity = async (productId, quantity) => {
    const parsedQuantity = Number(quantity);
    if (!Number.isInteger(parsedQuantity) || parsedQuantity < 1 || parsedQuantity > 99) return;
    try {
      const response = await api.put('/cart', { productId, quantity: parsedQuantity });
      setCart(response.data.data.cart);
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to update quantity.');
    }
  };

  const removeItem = async productId => {
    try {
      const response = await api.delete(`/cart/${userId}/${productId}`);
      setCart(response.data.data.cart);
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to remove this item.');
    }
  };

  const placeOrder = async event => {
    event.preventDefault();
    setError('');
    setSuccess('');

    if (!cart.items?.length) {
      setError('Your cart is empty.');
      return;
    }

    setSubmitting(true);
    try {
      const addressResponse = await api.post('/addresses', address);
      const shippingAddress = addressResponse.data.data.address._id;
      const orderResponse = await api.post('/orders', {
        shippingAddress,
        paymentMethod: 'Cash on Delivery'
      });

      const order = orderResponse.data.data.order;
      setCart({ items: [] });
      setSuccess(`Order placed successfully. Order ID: ${order._id}`);
      setAddress(emptyAddress);
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to place your order. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const total = (cart.items || []).reduce((sum, item) => {
    return sum + (Number(item.product?.price) || 0) * item.quantity;
  }, 0);

  if (loading) {
    return <Container className="py-5 text-center"><Spinner animation="border" /><p>Loading your cart...</p></Container>;
  }

  return (
    <Container className="py-4">
      <h2 className="mb-4">Your Shopping Cart</h2>
      {error && <Alert variant="danger" dismissible onClose={() => setError('')}>{error}</Alert>}
      {success && <Alert variant="success">{success}</Alert>}

      {!cart.items?.length ? (
        <Alert variant="info">Your cart is empty. Browse the products and add something you like.</Alert>
      ) : (
        <>
          {cart.items.map(item => (
            <BootstrapCard className="mb-3" key={item.product?._id}>
              <BootstrapCard.Body>
                <Row className="align-items-center">
                  <Col md={2}>
                    <BootstrapCard.Img
                      src={item.product?.image}
                      alt={item.product?.name || 'Product'}
                      style={{ objectFit: 'contain', maxHeight: '100px' }}
                    />
                  </Col>
                  <Col md={5}>
                    <strong>{item.product?.name || 'Unavailable product'}</strong>
                    <div>₹{Number(item.product?.price || 0).toLocaleString('en-IN')}</div>
                  </Col>
                  <Col md={2}>
                    <Form.Label htmlFor={`quantity-${item.product?._id}`}>Quantity</Form.Label>
                    <Form.Control
                      id={`quantity-${item.product?._id}`}
                      type="number"
                      min="1"
                      max="99"
                      value={item.quantity}
                      onChange={event => updateQuantity(item.product?._id, event.target.value)}
                    />
                  </Col>
                  <Col md={2}>
                    ₹{((Number(item.product?.price) || 0) * item.quantity).toLocaleString('en-IN')}
                  </Col>
                  <Col md={1}>
                    <Button variant="outline-danger" size="sm" onClick={() => removeItem(item.product?._id)}>Remove</Button>
                  </Col>
                </Row>
              </BootstrapCard.Body>
            </BootstrapCard>
          ))}

          <h4 className="text-end mb-4">Total: ₹{total.toLocaleString('en-IN')}</h4>

          <BootstrapCard>
            <BootstrapCard.Body>
              <h4>Delivery Address</h4>
              <p className="text-muted">Payment method: Cash on Delivery</p>
              <Form onSubmit={placeOrder}>
                <Row>
                  {[
                    ['street', 'Street address'],
                    ['city', 'City'],
                    ['state', 'State'],
                    ['zipCode', 'PIN code'],
                    ['country', 'Country']
                  ].map(([field, label]) => (
                    <Col md={6} key={field} className="mb-3">
                      <Form.Label htmlFor={field}>{label}</Form.Label>
                      <Form.Control
                        id={field}
                        required
                        value={address[field]}
                        onChange={event => setAddress(current => ({ ...current, [field]: event.target.value }))}
                      />
                    </Col>
                  ))}
                </Row>
                <Button type="submit" variant="success" disabled={submitting || !cart.items.length}>
                  {submitting ? 'Placing order...' : 'Place Order'}
                </Button>
              </Form>
            </BootstrapCard.Body>
          </BootstrapCard>
        </>
      )}
    </Container>
  );
}
