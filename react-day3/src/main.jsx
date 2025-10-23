import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client';
// import './index.css'
import App from './App.jsx';

//named import
// import{num1,num2,abc}from"./App.jsx";
// console.log(num1+num2);
// abc();


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
