const SignupList = ({ signups, filterCategory, onFilterChange }) => {
  return (
    <div>
      <h2>Signups List</h2>
      
      <div className="form-group">
        <label>Filter by Category</label>
        <select 
          value={filterCategory} 
          onChange={(e) => onFilterChange(e.target.value)}
        >
          <option value="">All Categories</option>
          <option value="colors">Colors</option>
          <option value="football">Football Team</option>
          <option value="college">College</option>
        </select>
      </div>

      {signups.length === 0 ? (
        <p>No signups found.</p>
      ) : (
        signups.map((signup) => (
          <div key={signup.id} className="signup-item">
            <strong>{signup.name}</strong> ({signup.email}) - {signup.phone}
            <br />
            <small>Category: {signup.category}</small>
          </div>
        ))
      )}
    </div>
  );
};

export default SignupList;
