import React, { useState } from 'react';

function ResumeForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    linkedin: '',
    github: '',
    education: '',
    experience: '',
    projects: '',
    skills: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="resume-form">
      {Object.entries(formData).map(([key, value]) => (
        <div key={key} className="form-group">
          <label>{key.toUpperCase()}</label>
          <textarea
            name={key}
            value={value}
            onChange={handleChange}
            rows={key === 'experience' || key === 'projects' ? 4 : 2}
          />
        </div>
      ))}
      <button type="submit">Generate Resume</button>
    </form>
  );
}

export default ResumeForm;