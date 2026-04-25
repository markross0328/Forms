import { useState } from 'react';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

const ControlledForm = ({ onSaveSuccess }) => {
  const [fields, setFields] = useState({
    name: '',
    email: '',
    phone: '',
    category: ''
  });

  const [fieldErrors, setFieldErrors] = useState({});
  const [saveStatus, setSaveStatus] = useState('READY'); // READY, SAVING, SUCCESS, ERROR

  const validateField = (name, value) => {
    let error = '';
    switch (name) {
      case 'name':
        if (!value.trim()) error = 'Name Required';
        break;
      case 'email':
        if (!value.trim()) error = 'Email Required';
        else if (!/\S+@\S+\.\S+/.test(value)) error = 'Invalid Email';
        break;
      case 'phone':
        if (!value.trim()) error = 'Phone Required';
        else if (!/^\d{10}$/.test(value)) error = '10-digit Phone Required';
        break;
      case 'category':
        if (!value) error = 'Category Required';
        break;
      default:
        break;
    }
    return error;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
    
    const error = validateField(name, value);
    setFieldErrors((prev) => ({ ...prev, [name]: error }));
    setSaveStatus('READY');
  };

  const validateForm = () => {
    const errors = {
      name: validateField('name', fields.name),
      email: validateField('email', fields.email),
      phone: validateField('phone', fields.phone),
      category: validateField('category', fields.category),
    };
    return !Object.values(errors).some((err) => err !== '');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setSaveStatus('SAVING');
    try {
      await axios.post(`${API_URL}/api/signups`, fields);
      setSaveStatus('SUCCESS');
      setFields({ name: '', email: '', phone: '', category: '' });
      setFieldErrors({});
      onSaveSuccess();
    } catch (err) {
      console.error(err);
      setSaveStatus('ERROR');
    }
  };

  const isFormValid = validateForm();

  return (
    <div className="form-wrapper">
      <h2>Sign Up</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name</label>
          <input 
            type="text" 
            name="name" 
            value={fields.name} 
            onChange={handleChange} 
            disabled={saveStatus === 'SAVING'}
          />
          {fieldErrors.name && <span className="error-text">{fieldErrors.name}</span>}
        </div>

        <div className="form-group">
          <label>Email</label>
          <input 
            type="email" 
            name="email" 
            value={fields.email} 
            onChange={handleChange} 
            disabled={saveStatus === 'SAVING'}
          />
          {fieldErrors.email && <span className="error-text">{fieldErrors.email}</span>}
        </div>

        <div className="form-group">
          <label>Phone Number</label>
          <input 
            type="text" 
            name="phone" 
            value={fields.phone} 
            onChange={handleChange} 
            disabled={saveStatus === 'SAVING'}
          />
          {fieldErrors.phone && <span className="error-text">{fieldErrors.phone}</span>}
        </div>

        <div className="form-group">
          <label>Category</label>
          <select 
            name="category" 
            value={fields.category} 
            onChange={handleChange}
            disabled={saveStatus === 'SAVING'}
          >
            <option value="">Select a category</option>
            <option value="colors">Colors</option>
            <option value="football">Football Team</option>
            <option value="college">College</option>
          </select>
          {fieldErrors.category && <span className="error-text">{fieldErrors.category}</span>}
        </div>

        <button type="submit" disabled={!isFormValid || saveStatus === 'SAVING'}>
          {saveStatus === 'SAVING' ? 'Saving...' : 'Submit'}
        </button>
      </form>

      {saveStatus !== 'READY' && (
        <div className={`status-message status-${saveStatus}`}>
          {saveStatus === 'SAVING' && 'Saving in progress... (5 second delay)'}
          {saveStatus === 'SUCCESS' && 'Saved successfully!'}
          {saveStatus === 'ERROR' && 'An error occurred while saving.'}
        </div>
      )}
    </div>
  );
};

export default ControlledForm;
