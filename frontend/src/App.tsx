import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [summary, setSummary] = useState('🤖 Loading AI-generated standup summary...');
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<string>('');

  const fetchSummary = async () => {
    setLoading(true);
    try {
      const response = await axios.get('http://localhost:3002/standup-summary');
      setSummary(response.data);
      setLastUpdated(new Date().toLocaleString());
    } catch (error) {
      console.error('Error fetching stand-up summary:', error);
      setSummary('❌ Error loading summary. Please check if the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSummary();
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <h1>🤖 AI Scrum Master</h1>
        <p className="subtitle">Intelligent Sprint Management & Team Insights</p>
        
        <div className="summary-container">
          <div className="summary-header">
            <h2>📊 Daily Standup Summary</h2>
            <button 
              onClick={fetchSummary} 
              disabled={loading}
              className="refresh-btn"
            >
              {loading ? '🔄 Refreshing...' : '🔄 Refresh Summary'}
            </button>
          </div>
          
          <div className="summary-content">
            <pre className="summary-text">{summary}</pre>
          </div>
          
          {lastUpdated && (
            <div className="last-updated">
              📅 Last updated: {lastUpdated}
            </div>
          )}
        </div>

        <div className="features-section">
          <h3>🚀 Key Features</h3>
          <div className="features-grid">
            <div className="feature-card">
              <span className="feature-icon">🎯</span>
              <h4>Jira Integration</h4>
              <p>Real-time sprint tracking</p>
            </div>
            <div className="feature-card">
              <span className="feature-icon">🤖</span>
              <h4>AI Insights</h4>
              <p>Intelligent analysis & recommendations</p>
            </div>
            <div className="feature-card">
              <span className="feature-icon">💬</span>
              <h4>Slack Bot</h4>
              <p>Automated standup reminders</p>
            </div>
          </div>
        </div>
      </header>
    </div>
  );
}

export default App; 