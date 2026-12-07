import React from 'react';
import { Navbar, Nav, Button, NavDropdown } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSignOut, faSignIn } from '@fortawesome/free-solid-svg-icons';
import { FcShop } from 'react-icons/fc';
import { FaShoppingCart } from 'react-icons/fa';
import './Header.css';

export default function Header() {
  const navigate = useNavigate();
  const authToken = window.sessionStorage.getItem('TokenValue');

  const logOut = () => {
    window.sessionStorage.removeItem('TokenValue');
    window.sessionStorage.removeItem('UserData');
    navigate('/LoginPage');
  };

  return (
    <Navbar bg="light" variant="light" expand="lg">
      <Navbar.Brand as={Link} to="/" className="heading" style={{ fontFamily: 'Lucida Handwriting', marginLeft: '30px' }}>
        <FcShop style={{ fontSize: '65px' }} /> <strong>Denims FX</strong>
      </Navbar.Brand>
      <Navbar.Toggle aria-controls="main-navbar" />
      <Navbar.Collapse id="main-navbar">
        <Nav className="mx-auto fs-5 align-items-center">
          <Nav.Link as={Link} to="/">Home</Nav.Link>
          <Nav.Link as={Link} to="/ProductPage">Products</Nav.Link>
          <NavDropdown title="Trending" id="basic-nav-dropdown">
            <NavDropdown.Item as={Link} to="/NewPage">New Releases</NavDropdown.Item>
            <NavDropdown.Item as={Link} to="/BestPage">Best Sellers</NavDropdown.Item>
            <NavDropdown.Item as={Link} to="/FlatPage">Flat 50% Off</NavDropdown.Item>
          </NavDropdown>
          <Nav.Link as={Link} to="/AboutPage">About Us</Nav.Link>
          <Nav.Link as={Link} to="/ContactPage">Contact</Nav.Link>
          <Button as={Link} to="/CardPage" variant="outline-dark" className="ms-lg-3">
            <FaShoppingCart className="me-2" /> Cart
          </Button>
          {!authToken ? (
            <Button as={Link} to="/LoginPage" variant="outline-dark" className="ms-2">
              <FontAwesomeIcon icon={faSignIn} className="me-2" /> Log In
            </Button>
          ) : (
            <Button variant="outline-dark" className="ms-2" onClick={logOut}>
              <FontAwesomeIcon icon={faSignOut} className="me-2" /> Log Out
            </Button>
          )}
        </Nav>
      </Navbar.Collapse>
    </Navbar>
  );
}
