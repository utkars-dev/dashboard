import React, { useState, useMemo, useEffect } from 'react';
import { Search, MapPin, TrendingUp, TrendingDown, Globe, Calendar, Filter, RefreshCw, Wheat, Sprout, Cloud, Sun, CloudRain, Wind, Thermometer, Droplets, Eye } from 'lucide-react';

const MandiPriceDashboard = () => {
  const [language, setLanguage] = useState('en');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [pincode, setPincode] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [weatherLoading, setWeatherLoading] = useState(false);
  const [weatherError, setWeatherError] = useState(null);

  // OpenWeather API key (you'll need to replace this with your actual API key)
  const WEATHER_API_KEY = 'YOUR_OPENWEATHER_API_KEY';

  // Mock data for demonstration
  const mockData = [
    {
      id: 1,
      crop: { en: 'Wheat', hi: 'गेहूं' },
      variety: { en: 'HD-2967', hi: 'एचडी-2967' },
      market: { en: 'Kota Mandi, Rajasthan', hi: 'कोटा मंडी, राजस्थान' },
      minPrice: 2180,
      maxPrice: 2250,
      modalPrice: 2215,
      trend: 'up',
      change: 45,
      date: '2025-09-07',
      category: 'grains',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOdk-6JQxr7QNrvoSBfrJ-K91bJ929UUDjlw&s'
    },
    {
      id: 2,
      crop: { en: 'Rice', hi: 'चावल' },
      variety: { en: 'Basmati', hi: 'बासमती' },
      market: { en: 'Karnal Mandi, Haryana', hi: 'करनाल मंडी, हरियाणा' },
      minPrice: 4500,
      maxPrice: 4800,
      modalPrice: 4650,
      trend: 'down',
      change: -120,
      date: '2025-09-07',
      category: 'grains',
      image: 'https://b1761949.smushcdn.com/1761949/wp-content/uploads/2023/01/rice-arroz-scaled-872x760.jpg?lossy=0&strip=1&webp=1'
    },
    {
      id: 3,
      crop: { en: 'Onion', hi: 'प्याज' },
      variety: { en: 'Red', hi: 'लाल' },
      market: { en: 'Lasalgaon Mandi, Maharashtra', hi: 'लासलगांव मंडी, महाराष्ट्र' },
      minPrice: 1800,
      maxPrice: 2200,
      modalPrice: 2000,
      trend: 'up',
      change: 200,
      date: '2025-09-07',
      category: 'vegetables',
      image: 'https://www.farmatma.in/wp-content/uploads/2017/12/onion-farming.jpg'
    },
    {
      id: 4,
      crop: { en: 'Tomato', hi: 'टमाटर' },
      variety: { en: 'Hybrid', hi: 'हाइब्रिड' },
      market: { en: 'Azadpur Mandi, Delhi', hi: 'आज़ादपुर मंडी, दिल्ली' },
      minPrice: 1200,
      maxPrice: 1600,
      modalPrice: 1400,
      trend: 'up',
      change: 150,
      date: '2025-09-07',
      category: 'vegetables',
      image: 'https://agricultureguruji.com/wp-content/uploads/2018/09/tomato-2643774_1280.jpg.webp'
    },
    {
      id: 5,
      crop: { en: 'Cotton', hi: 'कपास' },
      variety: { en: 'Medium Staple', hi: 'मध्यम स्टेपल' },
      market: { en: 'Guntur Mandi, Andhra Pradesh', hi: 'गुंटूर मंडी, आंध्र प्रदेश' },
      minPrice: 6200,
      maxPrice: 6500,
      modalPrice: 6350,
      trend: 'down',
      change: -80,
      date: '2025-09-07',
      category: 'cash-crops',
      image: 'https://static.toiimg.com/thumb/msid-123028623,imgsize-42874,width-400,height-225,resizemode-72/123028623.jpg'
    },
    {
      id: 6,
      crop: { en: 'Sugarcane', hi: 'गन्ना' },
      variety: { en: 'Co-238', hi: 'को-238' },
      market: { en: 'Muzaffarnagar Mandi, UP', hi: 'मुज़फ्फरनगर मंडी, यूपी' },
      minPrice: 380,
      maxPrice: 420,
      modalPrice: 400,
      trend: 'up',
      change: 15,
      date: '2025-09-07',
      category: 'cash-crops',
      image: 'https://www.shutterstock.com/image-photo/sugarcane-agriculture-economy-260nw-767632852.jpg'
    },
    {
      id: 7,
      crop: { en: 'Potato', hi: 'आलू' },
      variety: { en: 'Kufri Jyoti', hi: 'कुफरी ज्योति' },
      market: { en: 'Agra Mandi, UP', hi: 'आगरा मंडी, यूपी' },
      minPrice: 800,
      maxPrice: 1000,
      modalPrice: 900,
      trend: 'down',
      change: -50,
      date: '2025-09-07',
      category: 'vegetables',
      image: 'https://plantix.net/en/library/assets/custom/crop-images/potato.jpeg'
    },
    {
      id: 8,
      crop: { en: 'Soybean', hi: 'सोयाबीन' },
      variety: { en: 'JS-335', hi: 'जेएस-335' },
      market: { en: 'Indore Mandi, MP', hi: 'इंदौर मंडी, एमपी' },
      minPrice: 4200,
      maxPrice: 4400,
      modalPrice: 4300,
      trend: 'up',
      change: 100,
      date: '2025-09-07',
      category: 'oilseeds',
      image: 'https://cropwatch.unl.edu/sites/unl.edu.ianr.extension.cropwatch/media/image/soybean-hero.jpg'
    }
  ];

  const translations = {
    en: {
      title: 'Mandi Price Dashboard',
      subtitle: 'Real-time crop prices from nearest markets across India',
      search: 'Search crops or markets...',
      allLocations: 'All Locations',
      allCategories: 'All Categories',
      crop: 'Crop Details',
      variety: 'Variety',
      market: 'Market Location',
      minPrice: 'Minimum Price',
      maxPrice: 'Maximum Price',
      modalPrice: 'Modal Price',
      trend: 'Price Trend',
      change: 'Price Change',
      lastUpdated: 'Last Updated',
      currency: '₹/Quintal',
      grains: 'Grains & Cereals',
      vegetables: 'Vegetables',
      cashCrops: 'Cash Crops',
      oilseeds: 'Oilseeds & Pulses',
      refresh: 'Refresh Data',
      totalRecords: 'Total Records',
      showing: 'Showing',
      results: 'results',
      weather: 'Weather Forecast',
      enterPincode: 'Enter Pincode',
      getWeather: 'Get Weather',
      temperature: 'Temperature',
      humidity: 'Humidity',
      windSpeed: 'Wind Speed',
      visibility: 'Visibility',
      weatherDescription: 'Weather Description',
      weatherError: 'Weather data not available'
    },
    hi: {
      title: 'मंडी मूल्य डैशबोर्ड',
      subtitle: 'भारत भर के निकटतम बाजारों से फसलों की वास्तविक समय कीमतें',
      search: 'फसल या बाज़ार खोजें...',
      allLocations: 'सभी स्थान',
      allCategories: 'सभी श्रेणियां',
      crop: 'फसल विवरण',
      variety: 'किस्म',
      market: 'बाज़ार स्थान',
      minPrice: 'न्यूनतम मूल्य',
      maxPrice: 'अधिकतम मूल्य',
      modalPrice: 'मोडल मूल्य',
      trend: 'मूल्य रुझान',
      change: 'मूल्य परिवर्तन',
      lastUpdated: 'अंतिम अपडेट',
      currency: '₹/क्विंटल',
      grains: 'अनाज और अनाज',
      vegetables: 'सब्जियां',
      cashCrops: 'नकदी फसलें',
      oilseeds: 'तिलहन और दालें',
      refresh: 'डेटा रीफ्रेश करें',
      totalRecords: 'कुल रिकॉर्ड',
      showing: 'दिखाया जा रहा',
      results: 'परिणाम',
      weather: 'मौसम पूर्वानुमान',
      enterPincode: 'पिनकोड दर्ज करें',
      getWeather: 'मौसम प्राप्त करें',
      temperature: 'तापमान',
      humidity: 'आर्द्रता',
      windSpeed: 'हवा की गति',
      visibility: 'दृश्यता',
      weatherDescription: 'मौसम विवरण',
      weatherError: 'मौसम डेटा उपलब्ध नहीं'
    }
  };

  const t = translations[language];

  const categoryTranslations = {
    grains: t.grains,
    vegetables: t.vegetables,
    'cash-crops': t.cashCrops,
    oilseeds: t.oilseeds
  };

  // Weather API function
  const fetchWeatherData = async () => {
    if (!pincode || pincode.length !== 6) {
      setWeatherError('Please enter a valid 6-digit pincode');
      return;
    }

    setWeatherLoading(true);
    setWeatherError(null);

    try {
      // Note: In a real implementation, you would use your actual API key
      // For demo purposes, we'll simulate weather data
      if (WEATHER_API_KEY === 'YOUR_OPENWEATHER_API_KEY') {
        // Simulate API call with mock data
        setTimeout(() => {
          const mockWeatherData = {
            location: `Area for ${pincode}`,
            temperature: Math.round(Math.random() * 20 + 15), // 15-35°C
            description: ['Clear Sky', 'Partly Cloudy', 'Light Rain', 'Sunny'][Math.floor(Math.random() * 4)],
            humidity: Math.round(Math.random() * 40 + 40), // 40-80%
            windSpeed: Math.round(Math.random() * 15 + 5), // 5-20 km/h
            visibility: Math.round(Math.random() * 5 + 5), // 5-10 km
            icon: ['01d', '02d', '10d', '01d'][Math.floor(Math.random() * 4)]
          };
          setWeatherData(mockWeatherData);
          setWeatherLoading(false);
        }, 1000);
        return;
      }

      // Real API call (uncomment when you have a valid API key)
      /*
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?zip=${pincode},IN&appid=${WEATHER_API_KEY}&units=metric`
      );
      
      if (!response.ok) {
        throw new Error('Weather data not found');
      }
      
      const data = await response.json();
      
      setWeatherData({
        location: data.name,
        temperature: Math.round(data.main.temp),
        description: data.weather[0].description,
        humidity: data.main.humidity,
        windSpeed: Math.round(data.wind.speed * 3.6), // Convert m/s to km/h
        visibility: data.visibility ? Math.round(data.visibility / 1000) : 'N/A',
        icon: data.weather[0].icon
      });
      */
    } catch (error) {
      setWeatherError(error.message);
    }
    
    setWeatherLoading(false);
  };

  const getWeatherIcon = (iconCode) => {
    const iconMap = {
      '01d': Sun,
      '01n': Sun,
      '02d': Cloud,
      '02n': Cloud,
      '03d': Cloud,
      '03n': Cloud,
      '04d': Cloud,
      '04n': Cloud,
      '09d': CloudRain,
      '09n': CloudRain,
      '10d': CloudRain,
      '10n': CloudRain,
      '11d': CloudRain,
      '11n': CloudRain,
      '13d': Cloud,
      '13n': Cloud,
      '50d': Cloud,
      '50n': Cloud
    };
    
    return iconMap[iconCode] || Cloud;
  };

  const filteredData = useMemo(() => {
    return mockData.filter(item => {
      const matchesSearch = item.crop[language].toLowerCase().includes(searchTerm.toLowerCase()) ||
                           item.market[language].toLowerCase().includes(searchTerm.toLowerCase()) ||
                           item.variety[language].toLowerCase().includes(searchTerm.toLowerCase());
      const matchesLocation = selectedLocation === 'all' || item.market[language].includes(selectedLocation);
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
      
      return matchesSearch && matchesLocation && matchesCategory;
    });
  }, [searchTerm, selectedLocation, selectedCategory, language]);

  const uniqueLocations = [...new Set(mockData.map(item => item.market[language]))];
  const categories = [...new Set(mockData.map(item => item.category))];

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-green-50 via-emerald-50 to-blue-50">
      {/* Header */}
      <div className="w-full bg-white shadow-2xl border-b-4 border-green-500 sticky top-0 z-50">
        <div className="w-full max-w-none px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between py-6 gap-4">
            <div className="flex items-center space-x-6">
              <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-4 rounded-2xl shadow-xl">
                <Wheat className="h-10 w-10 text-white" />
              </div>
              <div className="text-center sm:text-left">
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                  {t.title}
                </h1>
                <p className="text-base sm:text-lg text-gray-600 mt-2 font-medium">
                  {t.subtitle}
                </p>
              </div>
            </div>
            
            {/* Language Toggle */}
            <button
              onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
              className="flex items-center space-x-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg hover:shadow-xl transform hover:scale-105 text-lg"
            >
              <Globe className="h-6 w-6" />
              <span>{language === 'en' ? 'हिन्दी' : 'English'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="w-full max-w-none px-4 sm:px-6 lg:px-8 py-8">
        {/* Weather Forecast Section */}
        <div className="bg-gradient-to-r from-blue-500 via-indigo-600 to-purple-600 rounded-3xl shadow-2xl p-8 mb-8 text-white">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-3 flex items-center justify-center">
              <Cloud className="h-8 w-8 mr-4" />
              {t.weather}
            </h2>
            <p className="text-blue-100 font-medium text-lg">
              {language === 'en' 
                ? 'Get real-time weather information for your farming location'
                : 'अपने कृषि स्थान के लिए वास्तविक समय मौसम की जानकारी प्राप्त करें'
              }
            </p>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-8">
            <div className="flex items-center space-x-4">
              <input
                type="text"
                placeholder={t.enterPincode}
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                className="px-6 py-3 rounded-xl text-gray-900 font-semibold text-lg focus:ring-4 focus:ring-white/30 outline-none"
                maxLength="6"
              />
              <button
                onClick={fetchWeatherData}
                disabled={weatherLoading}
                className="bg-white text-blue-600 px-8 py-3 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all disabled:opacity-50"
              >
                {weatherLoading ? (
                  <RefreshCw className="h-6 w-6 animate-spin" />
                ) : (
                  t.getWeather
                )}
              </button>
            </div>
          </div>

          {weatherError && (
            <div className="bg-red-500/20 border border-red-300 rounded-xl p-4 text-center">
              <p className="text-red-100 font-medium">{weatherError}</p>
            </div>
          )}

          {weatherData && (
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold mb-2">{weatherData.location}</h3>
                <div className="flex items-center justify-center space-x-4">
                  {React.createElement(getWeatherIcon(weatherData.icon), { className: "h-16 w-16" })}
                  <span className="text-5xl font-bold">{weatherData.temperature}°C</span>
                </div>
                <p className="text-xl font-medium mt-2 capitalize">{weatherData.description}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white/10 rounded-xl p-4 text-center">
                  <Thermometer className="h-8 w-8 mx-auto mb-2" />
                  <p className="font-bold text-lg">{t.temperature}</p>
                  <p className="text-2xl font-bold">{weatherData.temperature}°C</p>
                </div>
                <div className="bg-white/10 rounded-xl p-4 text-center">
                  <Droplets className="h-8 w-8 mx-auto mb-2" />
                  <p className="font-bold text-lg">{t.humidity}</p>
                  <p className="text-2xl font-bold">{weatherData.humidity}%</p>
                </div>
                <div className="bg-white/10 rounded-xl p-4 text-center">
                  <Wind className="h-8 w-8 mx-auto mb-2" />
                  <p className="font-bold text-lg">{t.windSpeed}</p>
                  <p className="text-2xl font-bold">{weatherData.windSpeed} km/h</p>
                </div>
                <div className="bg-white/10 rounded-xl p-4 text-center">
                  <Eye className="h-8 w-8 mx-auto mb-2" />
                  <p className="font-bold text-lg">{t.visibility}</p>
                  <p className="text-2xl font-bold">{weatherData.visibility} km</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-xl p-6 border-l-4 border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 font-semibold text-lg">{t.totalRecords}</p>
                <p className="text-3xl font-bold text-green-600">{mockData.length}</p>
              </div>
              <Sprout className="h-10 w-10 text-green-500" />
            </div>
          </div>
          
          <div className="bg-white rounded-2xl shadow-xl p-6 border-l-4 border-blue-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 font-semibold text-lg">{t.showing}</p>
                <p className="text-3xl font-bold text-blue-600">{filteredData.length}</p>
              </div>
              <Filter className="h-10 w-10 text-blue-500" />
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-6 border-l-4 border-purple-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 font-semibold text-lg">Markets</p>
                <p className="text-3xl font-bold text-purple-600">{uniqueLocations.length}</p>
              </div>
              <MapPin className="h-10 w-10 text-purple-500" />
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-6 border-l-4 border-orange-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 font-semibold text-lg">Categories</p>
                <p className="text-3xl font-bold text-orange-600">{categories.length}</p>
              </div>
              <TrendingUp className="h-10 w-10 text-orange-500" />
            </div>
          </div>
        </div>

        {/* Enhanced Filters and Search - REMOVED HOVER EFFECTS */}
        <div className="bg-gradient-to-r from-white via-green-50 to-blue-50 rounded-3xl shadow-2xl p-8 mb-8 border-2 border-green-200">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent mb-3 flex items-center justify-center">
              <Search className="h-8 w-8 mr-4 text-green-500" />
              Smart Search & Filter Center
            </h2>
            <p className="text-gray-600 font-medium text-lg">
              {language === 'en' 
                ? 'Find the exact crop prices you\'re looking for with our advanced filtering system'
                : 'हमारे उन्नत फ़िल्टरिंग सिस्टम के साथ सटीक फसल की कीमतें खोजें'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Enhanced Search - REMOVED HOVER EFFECTS */}
            <div className="relative">
              <label className="block text-sm font-bold text-green-700 mb-3 uppercase tracking-wide">
                🔍 {language === 'en' ? 'Search Crops & Markets' : 'फसल और बाज़ार खोजें'}
              </label>
              <div className="relative">
                <Search className="absolute left-5 top-1/2 transform -translate-y-1/2 text-green-500 h-6 w-6" />
                <input
                  type="text"
                  placeholder={t.search}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-14 pr-6 py-5 border-3 border-green-300 bg-white rounded-2xl focus:ring-4 focus:ring-green-200 focus:border-green-500 outline-none transition-all font-semibold text-lg shadow-lg"
                />
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm('')}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-red-500 transition-colors"
                  >
                    ✕
                  </button>
                )}
              </div>
              <div className="mt-2 text-xs text-gray-500 font-medium">
                {language === 'en' ? 'Type crop name, variety, or market location' : 'फसल का नाम, किस्म या बाज़ार का स्थान टाइप करें'}
              </div>
            </div>

            {/* Enhanced Location Filter - REMOVED HOVER EFFECTS */}
            <div className="relative">
              <label className="block text-sm font-bold text-blue-700 mb-3 uppercase tracking-wide">
                📍 {language === 'en' ? 'Filter by Location' : 'स्थान के अनुसार फ़िल्टर करें'}
              </label>
              <div className="relative">
                <MapPin className="absolute left-5 top-1/2 transform -translate-y-1/2 text-blue-500 h-6 w-6 z-10" />
                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="w-full pl-14 pr-6 py-5 border-3 border-blue-300 bg-white rounded-2xl focus:ring-4 focus:ring-blue-200 focus:border-blue-500 outline-none transition-all appearance-none font-semibold text-lg shadow-lg cursor-pointer"
                >
                  <option value="all" className="font-bold py-2">
                    🌍 {t.allLocations}
                  </option>
                  {uniqueLocations.map((location, index) => (
                    <option key={index} value={location} className="py-2">
                      📍 {location}
                    </option>
                  ))}
                </select>
                <div className="absolute right-5 top-1/2 transform -translate-y-1/2 pointer-events-none">
                  <svg className="h-5 w-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
              <div className="mt-2 text-xs text-gray-500 font-medium">
                {uniqueLocations.length} {language === 'en' ? 'markets available' : 'बाज़ार उपलब्ध'}
              </div>
            </div>

            {/* Enhanced Category Filter - REMOVED HOVER EFFECTS */}
            <div className="relative">
              <label className="block text-sm font-bold text-purple-700 mb-3 uppercase tracking-wide">
                🏷️ {language === 'en' ? 'Filter by Category' : 'श्रेणी के अनुसार फ़िल्टर करें'}
              </label>
              <div className="relative">
                <Filter className="absolute left-5 top-1/2 transform -translate-y-1/2 text-purple-500 h-6 w-6 z-10" />
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full pl-14 pr-6 py-5 border-3 border-purple-300 bg-white rounded-2xl focus:ring-4 focus:ring-purple-200 focus:border-purple-500 outline-none transition-all appearance-none font-semibold text-lg shadow-lg cursor-pointer"
                >
                  <option value="all" className="font-bold py-2">
                    🌾 {t.allCategories}
                  </option>
                  <option value="grains" className="py-2">🌾 {categoryTranslations.grains}</option>
                  <option value="vegetables" className="py-2">🥕 {categoryTranslations.vegetables}</option>
                  <option value="cash-crops" className="py-2">💰 {categoryTranslations['cash-crops']}</option>
                  <option value="oilseeds" className="py-2">🌻 {categoryTranslations.oilseeds}</option>
                </select>
                <div className="absolute right-5 top-1/2 transform -translate-y-1/2 pointer-events-none">
                  <svg className="h-5 w-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                  </div>
              </div>
              <div className="mt-2 text-xs text-gray-500 font-medium">
                {categories.length} {language === 'en' ? 'categories available' : 'श्रेणियां उपलब्ध'}
              </div>
            </div>

            {/* Enhanced Refresh Button - REMOVED HOVER EFFECTS */}
            <div className="relative">
              <label className="block text-sm font-bold text-orange-700 mb-3 uppercase tracking-wide">
                🔄 {language === 'en' ? 'Refresh Data' : 'डेटा रीफ्रेश करें'}
              </label>
              <button 
                onClick={() => {
                  // Add refresh animation or functionality here
                  setSearchTerm('');
                  setSelectedLocation('all');
                  setSelectedCategory('all');
                }}
                className="w-full flex items-center justify-center space-x-4 bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 text-white font-bold py-5 px-6 rounded-2xl transition-all shadow-xl transform text-lg border-2 border-orange-300"
              >
                <RefreshCw className="h-6 w-6" />
                <span>{t.refresh}</span>
              </button>
              <div className="mt-2 text-xs text-gray-500 font-medium text-center">
                {language === 'en' ? 'Reset all filters & get fresh data' : 'सभी फ़िल्टर रीसेट करें और नया डेटा पाएं'}
              </div>
            </div>
          </div>

          {/* Active Filters Display */}
          {(searchTerm || selectedLocation !== 'all' || selectedCategory !== 'all') && (
            <div className="mt-8 p-6 bg-white rounded-2xl shadow-lg border-2 border-green-200">
              <h3 className="text-lg font-bold text-gray-700 mb-4 flex items-center">
                <Filter className="h-5 w-5 mr-2 text-green-500" />
                {language === 'en' ? 'Active Filters:' : 'सक्रिय फ़िल्टर:'}
              </h3>
              <div className="flex flex-wrap gap-3">
                {searchTerm && (
                  <span className="bg-green-100 text-green-800 px-4 py-2 rounded-full font-semibold flex items-center">
                    🔍 Search: "{searchTerm}"
                    <button 
                      onClick={() => setSearchTerm('')}
                      className="ml-2 text-green-600 hover:text-red-500"
                    >
                      ✕
                    </button>
                  </span>
                )}
                {selectedLocation !== 'all' && (
                  <span className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full font-semibold flex items-center">
                    📍 {selectedLocation}
                    <button 
                      onClick={() => setSelectedLocation('all')}
                      className="ml-2 text-blue-600 hover:text-red-500"
                    >
                      ✕
                    </button>
                  </span>
                )}
                {selectedCategory !== 'all' && (
                  <span className="bg-purple-100 text-purple-800 px-4 py-2 rounded-full font-semibold flex items-center">
                    🏷️ {categoryTranslations[selectedCategory]}
                    <button 
                      onClick={() => setSelectedCategory('all')}
                      className="ml-2 text-purple-600 hover:text-red-500"
                    >
                      ✕
                    </button>
                  </span>
                )}
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedLocation('all');
                    setSelectedCategory('all');
                  }}
                  className="bg-red-100 text-red-800 px-4 py-2 rounded-full font-semibold hover:bg-red-200 transition-colors"
                >
                  🗑️ {language === 'en' ? 'Clear All' : 'सभी साफ़ करें'}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Price Cards for Mobile/Tablet */}
        <div className="lg:hidden space-y-6 mb-8">
          {filteredData.map((item, index) => (
            <div key={item.id} className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
              <div className="flex items-start space-x-4">
                <img 
                  src={item.image} 
                  alt={item.crop[language]}
                  className="w-20 h-20 rounded-xl object-cover border-2 border-gray-200"
                />
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{item.crop[language]}</h3>
                  <p className="text-gray-600 font-medium mb-2">{item.variety[language]}</p>
                  <div className="flex items-center text-gray-600 mb-3">
                    <MapPin className="h-4 w-4 mr-2" />
                    <span className="text-sm">{item.market[language]}</span>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mt-4">
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <p className="text-xs font-semibold text-gray-600 uppercase">{t.minPrice}</p>
                  <p className="text-lg font-bold text-gray-900">₹{item.minPrice.toLocaleString()}</p>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <p className="text-xs font-semibold text-gray-600 uppercase">{t.maxPrice}</p>
                  <p className="text-lg font-bold text-gray-900">₹{item.maxPrice.toLocaleString()}</p>
                </div>
              </div>
              
              <div className="flex items-center justify-between mt-4">
                <div className="text-center p-4 bg-blue-50 rounded-xl flex-1 mr-2">
                  <p className="text-sm font-semibold text-blue-600 uppercase">{t.modalPrice}</p>
                  <p className="text-2xl font-bold text-blue-700">₹{item.modalPrice.toLocaleString()}</p>
                </div>
                <div className={`flex items-center space-x-2 px-4 py-2 rounded-xl font-bold text-lg ${
                  item.trend === 'up' 
                    ? 'bg-green-100 text-green-700' 
                    : 'bg-red-100 text-red-700'
                }`}>
                  {item.trend === 'up' ? (
                    <TrendingUp className="h-5 w-5" />
                  ) : (
                    <TrendingDown className="h-5 w-5" />
                  )}
                  <span>
                    {item.trend === 'up' ? '+' : ''}₹{item.change}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-green-600 via-emerald-600 to-blue-600 text-white">
                <tr>
                  <th className="px-8 py-6 text-left text-sm font-bold uppercase tracking-wider">
                    {t.crop}
                  </th>
                  <th className="px-8 py-6 text-left text-sm font-bold uppercase tracking-wider">
                    {t.market}
                  </th>
                  <th className="px-8 py-6 text-center text-sm font-bold uppercase tracking-wider">
                    {t.minPrice}<br/><span className="text-xs font-normal opacity-90">{t.currency}</span>
                  </th>
                  <th className="px-8 py-6 text-center text-sm font-bold uppercase tracking-wider">
                    {t.maxPrice}<br/><span className="text-xs font-normal opacity-90">{t.currency}</span>
                  </th>
                  <th className="px-8 py-6 text-center text-sm font-bold uppercase tracking-wider">
                    {t.modalPrice}<br/><span className="text-xs font-normal opacity-90">{t.currency}</span>
                  </th>
                  <th className="px-8 py-6 text-center text-sm font-bold uppercase tracking-wider">
                    {t.trend}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredData.map((item, index) => (
                  <tr 
                    key={item.id} 
                    className={`${
                      index % 2 === 0 ? 'bg-white' : 'bg-gray-50/70'
                    }`}
                  >
                    <td className="px-8 py-6">
                      <div className="flex items-center space-x-4">
                        <img 
                          src={item.image} 
                          alt={item.crop[language]}
                          className="w-16 h-16 rounded-xl object-cover border-2 border-gray-200 shadow-md"
                        />
                        <div>
                          <div className="font-bold text-gray-900 text-xl mb-1">
                            {item.crop[language]}
                          </div>
                          <div className="text-gray-600 font-medium text-base">
                            {item.variety[language]}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center text-gray-700">
                        <MapPin className="h-5 w-5 mr-3 text-green-500" />
                        <span className="font-medium text-lg">{item.market[language]}</span>
                      </div>
                    </td>
                    <td className="px-8 py-6 text-center">
                      <div className="text-xl font-bold text-gray-900 bg-gray-100 py-3 px-4 rounded-lg">
                        ₹{item.minPrice.toLocaleString()}
                      </div>
                    </td>
                    <td className="px-8 py-6 text-center">
                      <div className="text-xl font-bold text-gray-900 bg-gray-100 py-3 px-4 rounded-lg">
                        ₹{item.maxPrice.toLocaleString()}
                      </div>
                    </td>
                    <td className="px-8 py-6 text-center">
                      <div className="text-2xl font-bold text-blue-700 bg-blue-100 py-3 px-4 rounded-xl border-2 border-blue-200">
                        ₹{item.modalPrice.toLocaleString()}
                      </div>
                    </td>
                    <td className="px-8 py-6 text-center">
                      <div className={`inline-flex items-center space-x-3 font-bold text-xl px-6 py-3 rounded-xl ${
                        item.trend === 'up' 
                          ? 'text-green-700 bg-green-100 border-2 border-green-200' 
                          : 'text-red-700 bg-red-100 border-2 border-red-200'
                      }`}>
                        {item.trend === 'up' ? (
                          <TrendingUp className="h-6 w-6" />
                        ) : (
                          <TrendingDown className="h-6 w-6" />
                        )}
                        <span>
                          {item.trend === 'up' ? '+' : ''}₹{item.change}
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Last Updated */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center space-x-4 bg-white px-8 py-4 rounded-2xl shadow-xl border border-gray-200">
            <Calendar className="h-6 w-6 text-green-500" />
            <span className="text-gray-700 font-bold text-lg">
              {t.lastUpdated}: {new Date().toLocaleDateString(language === 'hi' ? 'hi-IN' : 'en-IN', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })}
            </span>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-green-600 via-emerald-600 to-blue-600 text-white py-12 px-8 rounded-3xl shadow-2xl">
            <div className="flex items-center justify-center mb-4">
              <Wheat className="h-12 w-12 mr-4" />
              <h3 className="text-4xl font-bold">Smart India Hackathon 2025</h3>
            </div>
            <p className="text-green-100 text-xl font-medium max-w-3xl mx-auto leading-relaxed">
              {language === 'en' 
                ? 'Empowering farmers with real-time market intelligence and transparent pricing information across India' 
                : 'भारत भर में वास्तविक समय बाजार की जानकारी और पारदर्शी मूल्य निर्धारण जानकारी के साथ किसानों को सशक्त बनाना'
              }
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-6">
              <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-xl">
                <span className="text-white font-bold text-lg">Real-time Data</span>
              </div>
              <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-xl">
                <span className="text-white font-bold text-lg">Weather Integration</span>
              </div>
              <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-xl">
                <span className="text-white font-bold text-lg">Multilingual Support</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MandiPriceDashboard;