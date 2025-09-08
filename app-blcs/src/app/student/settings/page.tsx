'use client'
import { useState } from 'react';

export default function StudentSettings() {
  const [language, setLanguage] = useState('english');
  const [darkMode, setDarkMode] = useState(false);

  const handleLanguageChange = (selectedLanguage: string) => {
    setLanguage(selectedLanguage);
    //trigger language change logic
    console.log('Language changed to:', selectedLanguage);
  };

  const handleDarkModeToggle = () => {
    setDarkMode(!darkMode);
    //trigger dark mode toggle
    console.log('Dark mode toggled:', !darkMode);
  };

  return (
    <div className="p-8">
      {/* Page Title */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Student Settings</h1>
        <p className="text-gray-600">Customize your learning experience</p>
      </div>

      {/* Settings Sections */}
      <div className="space-y-8">
        
        {/* Language Settings */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-2">Language Settings</h2>
            <p className="text-gray-600 text-sm">Choose your preferred language for the interface</p>
          </div>
          
          <div className="space-y-4">
            {/* English Option */}
            <div 
              className={`p-4 border-2 rounded-lg cursor-pointer transition-all duration-200 ${
                language === 'english' 
                  ? 'border-green-500 bg-green-50' 
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => handleLanguageChange('english')}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-4 h-4 rounded-full border-2 ${
                    language === 'english' 
                      ? 'border-green-500 bg-green-500' 
                      : 'border-gray-300'
                  }`}>
                    {language === 'english' && (
                      <div className="w-2 h-2 bg-white rounded-full mx-auto mt-0.5"></div>
                    )}
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">English</h3>
                    <p className="text-sm text-gray-600">Default language</p>
                  </div>
                </div>
                <div className="text-2xl">🇺🇸</div>
              </div>
            </div>

            {/* Bengali Option */}
            <div 
              className={`p-4 border-2 rounded-lg cursor-pointer transition-all duration-200 ${
                language === 'bengali' 
                  ? 'border-green-500 bg-green-50' 
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => handleLanguageChange('bengali')}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-4 h-4 rounded-full border-2 ${
                    language === 'bengali' 
                      ? 'border-green-500 bg-green-500' 
                      : 'border-gray-300'
                  }`}>
                    {language === 'bengali' && (
                      <div className="w-2 h-2 bg-white rounded-full mx-auto mt-0.5"></div>
                    )}
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">বাংলা (Bengali)</h3>
                    <p className="text-sm text-gray-600">বাংলা ভাষায় ইন্টারফেস</p>
                  </div>
                </div>
                <div className="text-2xl">🇧🇩</div>
              </div>
            </div>
          </div>
        </div>

        {/* Appearance Settings */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-2">Appearance</h2>
            <p className="text-gray-600 text-sm">Customize how the interface looks</p>
          </div>
          
          {/* Dark Mode Toggle */}
          <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="text-xl">
                {darkMode ? '🌙' : '☀️'}
              </div>
              <div>
                <h3 className="font-medium text-gray-900">Dark Mode</h3>
                <p className="text-sm text-gray-600">
                  {darkMode ? 'Dark theme is enabled' : 'Switch to dark theme for better visibility in low light'}
                </p>
              </div>
            </div>
            
            {/* Toggle Switch */}
            <button
              onClick={handleDarkModeToggle}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 ${
                darkMode ? 'bg-green-600' : 'bg-gray-300'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 ${
                  darkMode ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Additional Settings Preview */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-2">Notifications</h2>
            <p className="text-gray-600 text-sm">Manage your notification preferences</p>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg bg-gray-50">
              <div>
                <h3 className="font-medium text-gray-700">Assignment Reminders</h3>
                <p className="text-sm text-gray-500">Get notified about upcoming assignments</p>
              </div>
              <div className="text-gray-400 text-sm">Coming Soon</div>
            </div>
            
            <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg bg-gray-50">
              <div>
                <h3 className="font-medium text-gray-700">Class Updates</h3>
                <p className="text-sm text-gray-500">Receive updates about class schedules</p>
              </div>
              <div className="text-gray-400 text-sm">Coming Soon</div>
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <button className="px-6 py-2 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors duration-200">
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}