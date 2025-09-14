import React, { useEffect, useState } from 'react'
import { getWeather } from '../Service/WeatherService';
import { useAuth0 } from '@auth0/auth0-react';
import { getCities } from '../Service/CityService';
import { Cloud, MapPin, Thermometer } from 'lucide-react';

export default function Weather() {
    const { getAccessTokenSilently, isAuthenticated } = useAuth0();
    const [cities, setCities] = useState([]);
    const [selectedCityId, setSelectedCityId] = useState('');
    const [weatherData, setWeatherData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchCities = async () => {
            try {
                const token = await getAccessTokenSilently({
                    audience: "https://weather-api"
                });

                localStorage.setItem('token', token);
                const response = await getCities();
                setCities(response);
            } catch (e) {
                console.error("error fetching cities: ", e);
                setError('Failed to fetch cities');
            }
        };

        if (isAuthenticated) {
            fetchCities();
        }
    }, [isAuthenticated]);

    const handleGetWeather = async () => {
        if (!selectedCityId) {
            setError('Please select a city');
            return;
        }

        setLoading(true);
        setError('');

        try {
            
            const response = await getWeather(selectedCityId);
            await new Promise(resolve => setTimeout(resolve, 500));
            setWeatherData(response);
        } catch (e) {
            console.error("error fetching weather: ", e);
            setError('Failed to fetch weather data');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-purple-900 flex items-center justify-center p-4">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8 w-full max-w-md border border-white/20">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-white mb-2">Weather Forecast</h1>
                    <p className="text-blue-100">Select a city to get weather information</p>
                </div>

                <div className="space-y-6">
                    <div>
                        <label htmlFor="city-select" className="block text-sm font-medium text-white mb-2">
                            Choose City
                        </label>
                        <select
                            id="city-select"
                            value={selectedCityId}
                            onChange={(e) => setSelectedCityId(e.target.value)}
                            className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent backdrop-blur-sm transition-all duration-200"
                        >
                            <option value="" className="bg-blue-900 text-white">Select a city...</option>
                            {cities.map((city) => (
                                <option key={city.id} value={city.id} className="bg-blue-900 text-white">
                                    {city.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <button
                        onClick={handleGetWeather}
                        disabled={loading || !selectedCityId}
                        className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 disabled:from-gray-500 disabled:to-gray-600 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 disabled:hover:scale-100 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    >
                        {loading ? (
                            <div className="flex items-center justify-center">
                                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                                Loading...
                            </div>
                        ) : (
                            'Get Weather'
                        )}
                    </button>

                    {error && (
                        <div className="bg-red-500/20 border border-red-500/50 text-red-100 px-4 py-3 rounded-lg backdrop-blur-sm">
                            {error}
                        </div>
                    )}

                    {weatherData && (
                         <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
                         <h3 className="text-xl font-semibold text-white mb-4 text-center">Weather Information</h3>
                         
                         <div className="space-y-4">
                           <div className="flex items-center justify-between">
                             <div className="flex items-center">
                               <Thermometer className="text-white mr-3" size={24} />
                               <span className="text-blue-100">Temperature:</span>
                             </div>
                             <span className="font-semibold text-white text-lg">{weatherData.temperature}°C</span>
                           </div>
                   
                           <div className="flex items-center justify-between">
                             <div className="flex items-center">
                               <MapPin className="text-white mr-3" size={24} />
                               <span className="text-blue-100">City:</span>
                             </div>
                             <span className="font-semibold text-white">{weatherData.cityName}</span>
                           </div>
                   
                           <div className="flex items-center justify-between">
                             <div className="flex items-center">
                               <Cloud className="text-white mr-3"size={24} />
                               <span className="text-blue-100">Condition:</span>
                             </div>
                             <span className="font-semibold text-white capitalize">{weatherData.description}</span>
                           </div>
                         </div>
                       </div>
                    )}
                </div>
            </div>
        </div>
    );
}