import React from 'react';
import { Cloud, LogIn, LogOut } from 'lucide-react';
import { useAuth0 } from "@auth0/auth0-react";
import { useNavigate } from 'react-router-dom';

export default function Home() {

    const { loginWithRedirect, logout, isAuthenticated } = useAuth0();
    const navigate = useNavigate();
    

    const handleLogin = () => {
        loginWithRedirect()
    };

    const handleLogout = () => {
        logout({returnTo: window.location.origin})
    };

    const handleWeather = () => {
        navigate('/weather')
    };

    
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-purple-900">
      <div className="px-4 pt-30 py-12">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Weather
            <span className="block bg-gradient-to-r from-blue-300 to-purple-300 bg-clip-text text-transparent">
              Forecasting
            </span>
          </h1>
          <p className="text-xl text-white/80 mb-12 max-w-2xl mx-auto leading-relaxed">
            Get accurate weather forecasts, real-time updates, and detailed meteorological data for any location worldwide.
          </p>
          { !isAuthenticated ? (
          <button 
          onClick={() => handleLogin()}
          className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-full hover:bg-white/20 transition-all duration-300 flex items-center space-x-3 mx-auto border border-white/20 hover:border-white/40 hover:scale-105 shadow-lg">
            <LogIn className="w-5 h-5" />
            <span className="text-lg font-medium">Login to Check Weather</span>
          </button>
          ) : (
          <div className='flex flex-col gap-5'>
           <button 
           onClick={() => handleWeather()}
           className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-full hover:bg-white/20 transition-all duration-300 flex items-center space-x-3 mx-auto border border-white/20 hover:border-white/40 hover:scale-105 shadow-lg">
                <Cloud className="w-5 h-5" />
                <span className="text-lg font-medium">Go to Weather</span>
          </button>
          <button
          onClick={() => handleLogout()} 
          className="bg-white/10 backdrop-blur-sm text-white px-16 py-4 rounded-full hover:bg-white/20 transition-all duration-300 flex items-center space-x-3 mx-auto border border-white/20 hover:border-white/40 hover:scale-105 shadow-lg">
                <LogOut className="w-5 h-5" />
                <span className="text-lg font-medium">Logout</span>
          </button>
         
          </div>
          )
          }
        </div>
      </div>
    </div>
  );
}