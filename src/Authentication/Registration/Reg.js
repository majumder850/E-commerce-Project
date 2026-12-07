import React, { useState } from 'react';
import './Reg.css';
import { useFormik } from 'formik';
import { useNavigate } from 'react-router-dom';
import { Button } from 'react-bootstrap';
import api from '../../services/api';

const validateForm = values => {
  const errors = {};
  if (!values.name || values.name.trim().length < 2) errors.name = 'Enter a name with at least 2 characters';
  if (!values.email) errors.email = 'Please enter your email';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = 'Enter a valid email';
  if (!values.password) errors.password = 'Please enter a password';
  else if (values.password.length < 8) errors.password = 'Password must contain at least 8 characters';
  return errors;
};

export default function Reg() {
  const navigate = useNavigate();
  const [serverError, setServerError] = useState('');

  const formik = useFormik({
    initialValues: { name: '', email: '', password: '' },
    validate: validateForm,
    onSubmit: async values => {
      setServerError('');
      try {
        const response = await api.post('/users/register', {
          name: values.name.trim(),
          email: values.email.trim().toLowerCase(),
          password: values.password
        });
        navigate('/LoginPage', { state: { message: response.data.message || 'Account created. Please log in.' } });
      } catch (error) {
        setServerError(error.response?.data?.message || 'Unable to register. Please try again.');
      }
    }
  });

  return (
    <div className="background">
      <form onSubmit={formik.handleSubmit} className="rtu">
        <h2 className="signup">REGISTRATION FORM</h2>
        {serverError && <p role="alert" className="invalid">{serverError}</p>}

        <label htmlFor="name" className="un">Name:</label>
        <input id="name" type="text" name="name" placeholder="Enter your name"
          value={formik.values.name} onChange={formik.handleChange} onBlur={formik.handleBlur}
          className="input1" autoComplete="name" />
        {formik.touched.name && formik.errors.name && <span className="invalid">{formik.errors.name}</span>}

        <label htmlFor="email" className="em">Email:</label>
        <input id="email" type="email" name="email" placeholder="Enter email"
          value={formik.values.email} onChange={formik.handleChange} onBlur={formik.handleBlur}
          className="input2" autoComplete="email" />
        {formik.touched.email && formik.errors.email && <span className="invalid2">{formik.errors.email}</span>}

        <label htmlFor="password" className="pass">Password:</label>
        <input id="password" type="password" name="password" placeholder="Create a password"
          value={formik.values.password} onChange={formik.handleChange} onBlur={formik.handleBlur}
          className="input2" autoComplete="new-password" />
        {formik.touched.password && formik.errors.password && <span className="invalid2">{formik.errors.password}</span>}

        <Button type="submit" variant="info" disabled={formik.isSubmitting || !formik.isValid || !formik.dirty} className="btnSignup">
          {formik.isSubmitting ? 'Creating account...' : 'Register'}
        </Button>
      </form>
    </div>
  );
}
