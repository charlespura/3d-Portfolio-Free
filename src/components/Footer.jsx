import React from 'react';

function Footer() {
  return (
    <footer className="footer">
      <p>Let’s build something unforgettable.</p>
      <div className="footer-row">
        <span>charles.pura@email.com</span>
        <span>Manila, PH</span>
      </div>
      <p>
        Built by{' '}
        <a href="https://charlespuraportfolio.vercel.app" target="_blank" rel="noopener">Charles Pura</a> ·{' '}
        <a href="https://github.com/charlespura" target="_blank" rel="noopener">GitHub</a>
      </p>
    </footer>
  );
}

export default Footer;
