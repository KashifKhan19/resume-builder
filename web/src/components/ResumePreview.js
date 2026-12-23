import React from 'react';

function ResumePreview({ data }) {
  return (
    <div id="resume-preview" className="resume-preview">
      <h1>{data.name}</h1>
      <p>{data.email} | {data.phone}</p>
      <p>{data.linkedin} | {data.github}</p>

      <h2>Education</h2>
      <p>{data.education}</p>

      <h2>Experience</h2>
      <ul>
        {data.experience.split('\n').map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>

      <h2>Projects</h2>
      <ul>
        {data.projects.split('\n').map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>

      <h2>Technical Skills</h2>
      <p>{data.skills}</p>
    </div>
  );
}

export default ResumePreview;