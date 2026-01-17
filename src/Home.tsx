// Home.tsx (Updated)
import React, { useState, ChangeEvent, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, FileJson, Sparkles } from 'lucide-react';
import './Home.css';

const Home: React.FC = () => {
  const [jsonInput, setJsonInput] = useState<string>('');

  const navigate = useNavigate();

  // Clear any existing JSON data when coming to home
  useEffect(() => {
    localStorage.removeItem('jsonData');
  }, []);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    try {
      const jsonData = JSON.parse(jsonInput);
      localStorage.setItem('jsonData', JSON.stringify(jsonData));
      navigate('/custom_lineage_beta/app');
    } catch (error) {
      alert('Invalid JSON data. Please check your input and try again.');
    }
  };

  const handleChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    setJsonInput(event.target.value);
  };

  const handleFileUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const content = e.target?.result as string;
        setJsonInput(content);
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className="modern-home modern-home--no-sidebar">
      <div className="home-content home-content--full-width">
        <div className="home-container">
          {/* Hero Section */}
          <div className="hero-section">
            <div className="hero-icon">
              <Sparkles size={48} />
            </div>
            <h1 className="hero-title">Data Lineage Visualization</h1>
            <p className="hero-subtitle">
              Transform your data relationships into interactive, visual lineage graphs
            </p>
          </div>

          {/* Input Section */}
          <div className="input-section">
            <form onSubmit={handleSubmit} className="input-form">
              <div className="input-header">
                <div className="input-label">
                  <FileJson size={20} />
                  <span>Paste or upload your JSON data</span>
                </div>
                <label htmlFor="file-upload" className="upload-button">
                  <Upload size={18} />
                  <span>Upload File</span>
                  <input
                    id="file-upload"
                    type="file"
                    accept=".json"
                    onChange={handleFileUpload}
                    style={{ display: 'none' }}
                  />
                </label>
              </div>

              <textarea
                className="json-textarea"
                rows={15}
                placeholder={`Paste your JSON data here...\n\nExample format:\n[\n  {\n    "name": "TABLE_NAME",\n    "type": "TABLE",\n    "child": [...],\n    "parent": [...]\n  }\n]`}
                value={jsonInput}
                onChange={handleChange}
              />

              <button 
                type="submit" 
                className="visualize-button"
                disabled={!jsonInput.trim()}
              >
                <Sparkles size={20} />
                Visualize Lineage
              </button>
            </form>
          </div>

          {/* Features Section */}
          <div className="features-section">
            <div className="feature-card">
              <div className="feature-icon">🎯</div>
              <h3>Interactive Graph</h3>
              <p>Explore data relationships with zoom, pan, and click interactions</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔍</div>
              <h3>Smart Search</h3>
              <p>Quickly find and highlight specific nodes in your lineage</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3>Export Options</h3>
              <p>Download high-resolution images of your lineage graphs</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;