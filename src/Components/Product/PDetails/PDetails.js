import React, { useEffect, useState } from 'react';
import { Card, Row, Col, Button, Spinner, Alert } from 'react-bootstrap';
import { useNavigate, useParams } from 'react-router-dom';
import ProductObj from '../Product.json';
import api from '../../../services/api';

export default function PDetails() {
  const { prodname, subname } = useParams();
  const navigate = useNavigate();
  const [apiProduct, setApiProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [message, setMessage] = useState('');

  const productData = ProductObj.Product.find(item => item.p_name === prodname);
  const singleProduct = productData?.p_subcat.find(item => item.s_name === subname);

  useEffect(() => {
    let active = true;
    api.get('/products')
      .then(response => {
        const expectedName = `${prodname} - ${subname}`;
        const match = response.data.data.products.find(item => item.name === expectedName);
        if (active) setApiProduct(match || null);
      })
      .catch(() => {
        if (active) setMessage('Could not connect to the product API. Please try again later.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, [prodname, subname]);

  const addToCart = async () => {
    if (!window.sessionStorage.getItem('TokenValue')) {
      navigate('/LoginPage');
      return;
    }
    if (!apiProduct) {
      setMessage('This product is not in the backend catalogue yet. The administrator must import the product catalogue first.');
      return;
    }
    setAdding(true);
    setMessage('');
    try {
      await api.post('/cart', { productId: apiProduct._id, quantity: 1 });
      setMessage('Added to your cart.');
    } catch (error) {
      setMessage(error.response?.data?.message || 'Unable to add this product to your cart.');
    } finally {
      setAdding(false);
    }
  };

  if (!singleProduct) return <Alert variant="warning" className="m-4">Product not found.</Alert>;

  return (
    <div className="container py-4">
      <Row className="align-items-center g-4">
        <Col md={5}>
          <Card>
            <Card.Img variant="top" src={singleProduct.s_img} alt={singleProduct.s_name} style={{ objectFit: 'contain', maxHeight: '420px', padding: '20px' }} />
          </Card>
        </Col>
        <Col md={7}>
          <h2>{singleProduct.s_name}</h2>
          <p>{singleProduct.desc}</p>
          <h3>₹{Number(singleProduct.price).toLocaleString('en-IN')}</h3>
          {loading ? <Spinner animation="border" size="sm" className="me-2" /> : null}
          <Button variant="primary" onClick={addToCart} disabled={adding || loading}>
            {adding ? 'Adding...' : 'Add to Cart'}
          </Button>
          <Button variant="outline-secondary" className="ms-2" onClick={() => navigate('/CardPage')}>
            View Cart
          </Button>
          {message && <Alert className="mt-3" variant={message.includes('Added') ? 'success' : 'warning'}>{message}</Alert>}
        </Col>
      </Row>
    </div>
  );
}
