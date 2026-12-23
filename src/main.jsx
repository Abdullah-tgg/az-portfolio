import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from "react-router-dom";

// import App component
import App from './App.jsx';

// import bootstrap css and js
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.min.js';

// import custom css
import './App.css';

// Section backgrounds, resized and converted to WebP at build time. CSS url()
// can't take vite-imagetools queries, so the URLs reach App.css as variables.
import heroBg from './assets/images/backgrounds/hero-bg.jpg?w=1920&format=webp&quality=72';
import testimonialsBg from './assets/images/backgrounds/testimonial-bg.jpg?w=1920&format=webp&quality=72';

document.documentElement.style.setProperty('--masthead-image', `url(${heroBg})`);
document.documentElement.style.setProperty('--testimonials-image', `url(${testimonialsBg})`);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
