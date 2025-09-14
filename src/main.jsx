import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Auth0Provider } from '@auth0/auth0-react';

const Domain = import.meta.env.VITE_DOMAIN;
const Client_Id = import.meta.env.VITE_CLIENT_ID;

createRoot(document.getElementById('root')).render(
  <Auth0Provider
      domain = {Domain}
      clientId=  {Client_Id}
      authorizationParams={{ 
        redirect_uri: window.location.origin,
        audience: "https://weather-api" }}
    >
    <App />
  </Auth0Provider>
)
