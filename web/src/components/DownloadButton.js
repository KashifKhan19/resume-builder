import React from 'react';
import html2pdf from 'html2pdf.js';

function DownloadButton() {
  const handleDownload = () => {
    const element = document.getElementById('resume-preview');
    html2pdf().from(element).save('resume.pdf');
  };

  return <button onClick={handleDownload}>Download PDF</button>;
}

export default DownloadButton;