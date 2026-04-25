import { useState, useEffect } from 'react';
import axios from 'axios';
import ControlledForm from './components/ControlledForm';
import SignupList from './components/SignupList';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

function App() {
  const [signups, setSignups] = useState([]);
  const [filterCategory, setFilterCategory] = useState('');

  const fetchSignups = async (category = '') => {
    try {
      const url = category ? `${API_URL}/api/signups?category=${category}` : `${API_URL}/api/signups`;
      const response = await axios.get(url);
      setSignups(response.data);
    } catch (error) {
      console.error("Error fetching signups:", error);
    }
  };

  useEffect(() => {
    fetchSignups(filterCategory);
  }, [filterCategory]);

  return (
    <div className="container">
      <h1>Controlled Form Assignment</h1>
      <ControlledForm onSaveSuccess={() => fetchSignups(filterCategory)} />
      <hr />
      <SignupList 
        signups={signups} 
        filterCategory={filterCategory} 
        onFilterChange={setFilterCategory} 
      />
    </div>
  );
}

export default App;
