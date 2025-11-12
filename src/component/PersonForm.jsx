import React, { useState } from 'react';

function PersonForm({ onAdd }) {
  let [form, setForm] = useState({ name: '', money: '' });

  let handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  let handleSubmit = (e) => {
    e.preventDefault();
    let { name,  money } = form;
    if (!name || isNaN(parseFloat(money))) return;

    onAdd({
      name,
      
      money: parseFloat(money),
    });

    setForm({ name: '', money: '' });
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <label htmlFor="name" className="form-label">Name</label>
        <input
          type="text"
          className="form-control"
          id="name"
          name="name"
          value={form.name}
          onChange={handleChange}
        />
      </div>
      <div className="mb-3">
        <label htmlFor="money" className="form-label">Money</label>
        <input
          type="text"
          className="form-control"
          id="money"
          name="money"
          value={form.money}
          onChange={handleChange}
        />
      </div>
      <button type="submit" className="btn btn-primary">Add</button>
    </form>
  );
}

export default PersonForm;