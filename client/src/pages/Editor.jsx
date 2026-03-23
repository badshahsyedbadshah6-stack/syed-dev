import React, { useState } from 'react';

const Editor = () => {
  const [activeTab, setActiveTab] = useState('preview');
  const [projectName, setProjectName] = useState('My Awesome Website');

  return (
    <div className="editor-page">
      <div className="editor-header">
        <input
          type="text"
          value={projectName}
          onChange={(e) => setProjectName(e.target.value)}
          className="project-title-input"
        />
        <div className="editor-actions">
          <button className="save-btn">Save</button>
          <button className="publish-btn">Publish</button>
        </div>
      </div>

      <div className="editor-tabs">
        <button 
          className={activeTab === 'preview' ? 'tab active' : 'tab'}
          onClick={() => setActiveTab('preview')}
        >
          Preview
        </button>
        <button 
          className={activeTab === 'code' ? 'tab active' : 'tab'}
          onClick={() => setActiveTab('code')}
        >
          Code
        </button>
        <button 
          className={activeTab === 'settings' ? 'tab active' : 'tab'}
          onClick={() => setActiveTab('settings')}
        >
          Settings
        </button>
      </div>

      <div className="editor-content">
        {activeTab === 'preview' && (
          <div className="preview-panel">
            <div className="device-preview">
              <div className="desktop-preview">
                <iframe 
                  title="website-preview" 
                  src="about:blank" 
                  className="preview-frame"
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'code' && (
          <div className="code-editor">
            <pre>// Generated code will appear here</pre>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="settings-panel">
            <h3>Project Settings</h3>
            <div className="setting-group">
              <label>Primary Language</label>
              <select>
                <option>English</option>
                <option>Spanish</option>
                <option>French</option>
              </select>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Editor;
