'use client'
import { useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { useRouter, usePathname } from 'next/navigation';

// Note: This is a client component, so it doesn't need to handle async params
// The locale is handled by the useLocale() hook from next-intl
export default function StudentSettings() {
  const t = useTranslations('settings');
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  
  const [language, setLanguage] = useState(locale);
  const [darkMode, setDarkMode] = useState(false);

  const handleLanguageChange = (selectedLanguage: string) => {
    setLanguage(selectedLanguage);
    
    // Get the pathname without the locale
    const pathWithoutLocale = pathname.replace(`/${locale}`, '');
    
    // Navigate to the new locale
    router.push(`/${selectedLanguage}${pathWithoutLocale}`);
    
    console.log('Language changed to:', selectedLanguage);
  };

  const handleDarkModeToggle = () => {
    setDarkMode(!darkMode);
    console.log('Dark mode toggled:', !darkMode);
  };

  return (
    <div className="p-8">
      {/* Page Title */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">{t('title')}</h1>
        <p className="text-gray-600">{t('subtitle')}</p>
      </div>

      {/* Settings Sections */}
      <div className="space-y-8">
        
        {/* Language Settings */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-2">{t('language.title')}</h2>
            <p className="text-gray-600 text-sm">{t('language.subtitle')}</p>
          </div>
          
          <div className="space-y-4">
            {/* English Option */}
            <div 
              className={`p-4 border-2 rounded-lg cursor-pointer transition-all duration-200 ${
                language === 'en' 
                  ? 'border-green-500 bg-green-50' 
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => handleLanguageChange('en')}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-4 h-4 rounded-full border-2 ${
                    language === 'en' 
                      ? 'border-green-500 bg-green-500' 
                      : 'border-gray-300'
                  }`}>
                    {language === 'en' && (
                      <div className="w-2 h-2 bg-white rounded-full mx-auto mt-0.5"></div>
                    )}
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">{t('language.english')}</h3>
                    <p className="text-sm text-gray-600">{t('language.englishDesc')}</p>
                  </div>
                </div>
                <div className="text-2xl">🇺🇸</div>
              </div>
            </div>

            {/* Bengali Option */}
            <div 
              className={`p-4 border-2 rounded-lg cursor-pointer transition-all duration-200 ${
                language === 'bn' 
                  ? 'border-green-500 bg-green-50' 
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => handleLanguageChange('bn')}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-4 h-4 rounded-full border-2 ${
                    language === 'bn' 
                      ? 'border-green-500 bg-green-500' 
                      : 'border-gray-300'
                  }`}>
                    {language === 'bn' && (
                      <div className="w-2 h-2 bg-white rounded-full mx-auto mt-0.5"></div>
                    )}
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">{t('language.bengali')}</h3>
                    <p className="text-sm text-gray-600">{t('language.bengaliDesc')}</p>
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
            <h2 className="text-lg font-semibold text-gray-900 mb-2">{t('appearance.title')}</h2>
            <p className="text-gray-600 text-sm">{t('appearance.subtitle')}</p>
          </div>
          
          {/* Dark Mode Toggle */}
          <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="text-xl">
                {darkMode ? '🌙' : '☀️'}
              </div>
              <div>
                <h3 className="font-medium text-gray-900">{t('appearance.darkMode')}</h3>
                <p className="text-sm text-gray-600">
                  {darkMode ? t('appearance.darkModeEnabled') : t('appearance.darkModeDisabled')}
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
            <h2 className="text-lg font-semibold text-gray-900 mb-2">{t('notifications.title')}</h2>
            <p className="text-gray-600 text-sm">{t('notifications.subtitle')}</p>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg bg-gray-50">
              <div>
                <h3 className="font-medium text-gray-700">{t('notifications.assignmentReminders')}</h3>
                <p className="text-sm text-gray-500">{t('notifications.assignmentRemindersDesc')}</p>
              </div>
              <div className="text-gray-400 text-sm">{t('notifications.comingSoon')}</div>
            </div>
            
            <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg bg-gray-50">
              <div>
                <h3 className="font-medium text-gray-700">{t('notifications.classUpdates')}</h3>
                <p className="text-sm text-gray-500">{t('notifications.classUpdatesDesc')}</p>
              </div>
              <div className="text-gray-400 text-sm">{t('notifications.comingSoon')}</div>
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <button className="px-6 py-2 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors duration-200">
            {t('saveChanges')}
          </button>
        </div>
      </div>
    </div>
  );
}