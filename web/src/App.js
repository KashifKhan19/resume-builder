import React, { useState } from 'react';
import ResumeForm from './components/ResumeForm';
import ResumePreview from './components/ResumePreview';
import DownloadButton from './components/DownloadButton';
import './App.css';

function App() {
  const [resumeData, setResumeData] = useState(null);

  return (
    <div className="App">
      <h1>ATS Resume Builder</h1>
      <ResumeForm onSubmit={setResumeData} />
      {resumeData && (
        <>
          <ResumePreview data={resumeData} />
          <DownloadButton />
        </>
      )}
    </div>
  );
}

export default App;