import React, { useEffect, useState } from 'react';
import './App.css';

function PolicyPage() {
  const [htmlContent, setHtmlContent] = useState('');

  useEffect(() => {
    fetch('/policy.html')
      .then((res) => res.text())
      .then((text) => {
        const doc = new DOMParser().parseFromString(text, 'text/html');
        const main = doc.querySelector('main');
        setHtmlContent(main ? main.innerHTML : doc.body.innerHTML);
      })
      .catch((err) => console.error('Failed to load policy.html:', err));
  }, []);

  return (
    <main className="container policy-page" dangerouslySetInnerHTML={{ __html: htmlContent }} />
  );
}

export default PolicyPage;
