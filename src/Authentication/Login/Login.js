import React, { useState } from 'react';
import './Login.css';
import { useFormik } from 'formik';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from 'react-bootstrap';
import api from '../../services/api';

const validateForm = values => {
  const errors = {};
  if (!values.email) errors.email = 'Please enter your email';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = 'Enter a valid email';
  if (!values.password) errors.password = 'Please enter your password';
  return errors;
};

export default function Login() {
  const navigate = useNavigate();
  const [serverError, setServerError] = useState('');

  const formik = useFormik({
    initialValues: { email: '', password: '' },
    validate: validateForm,
    onSubmit: async values => {
      setServerError('');
      try {
        const response = await api.post('/users/login', values);
        const token = response.data.data?.token || response.data.token;
        const user = response.data.data?.user;

        if (!token || !user) {
          throw new Error('The API returned an incomplete login response.');
        }

        window.sessionStorage.setItem('TokenValue', token);
        window.sessionStorage.setItem('UserData', JSON.stringify(user));
        navigate('/ProductPage');
      } catch (error) {
        setServerError(error.response?.data?.message || error.message || 'Unable to log in. Please try again.');
      }
    }
  });

  return (
    <div className="background">
      <form onSubmit={formik.handleSubmit} className="rtu">
        <h2 className="login">Log In Form</h2>
        {serverError && <p role="alert" className="invalid">{serverError}</p>}

        <label htmlFor="email" className="em">Email:</label>
        <input
          id="email"
          type="email"
          name="email"
          placeholder="Enter email"
          value={formik.values.email}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          className="input1"
          autoComplete="email"
        />
        {formik.touched.email && formik.errors.email && <span className="invalid">{formik.errors.email}</span>}

        <label htmlFor="password" className="pass">Password:</label>
        <input
          id="password"
          type="password"
          name="password"
          placeholder="Enter password"
          value={formik.values.password}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          className="input2"
          autoComplete="current-password"
        />
        {formik.touched.password && formik.errors.password && <span className="invalid2">{formik.errors.password}</span>}

        <Button type="submit" variant="info" disabled={formik.isSubmitting || !formik.isValid || !formik.dirty} className="btnLogin">
          {formik.isSubmitting ? 'Logging in...' : 'Log in'}
        </Button>
        <p><Link to="/RegPage" className="notMem">Not a member? Register here</Link></p>
      </form>
    </div>
  );
}
