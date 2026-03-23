import React, { useState } from 'react';

const Settings = () => {
  const [settings, setSettings] = useState({
    defaultLanguage: 'en',
    theme: 'light',
    autoSave: true
  });

  const handleSettingChange = (key, value) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  return (
    <div className="settings-page">
      <h1>Settings</h1>
      
      <div className="settings-section">
        <h2>General Settings</h2>
        
        <div className="setting-item">
          <label>Default Language</label>
          <select 
            value={settings.defaultLanguage}
            onChange={(e) => handleSettingChange('defaultLanguage', e.target.value)}
          >
            <option value="en">English</option>
            <option value="es">Spanish</option>
            <option value="fr">French</option>
            <option value="de">German</option>
          </select>
        </div>

        <div className="setting-item">
          <label>Theme</label>
          <select 
            value={settings.theme}
            onChange={(e) => handleSettingChange('theme', e.target.value)}
          >
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </div>

        <div className="setting-item">
          <label>
            <input
              type="checkbox"
              checked={settings.autoSave}
              onChange={(e) => handleSettingChange('autoSave', e.target.checked)}
            />
            Auto-save projects
          </label>
        </div>
      </div>

      <div className="settings-section">
        <h2>Figma Integration</h2>
        <p>Connect your Figma account to enable seamless design importing</p>
        <button className="connect-btn">Connect Figma Account</button>
      </div>

      <button className="save-settings-btn">Save Settings</button>
    </div>
  );
};

export default Settings;
