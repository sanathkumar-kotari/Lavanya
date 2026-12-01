import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

class PortfolioErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <div
          style={{
            minHeight: '100vh',
            padding: '24px',
            backgroundColor: '#090b10',
            color: '#f4f6fb',
            fontFamily: 'system-ui, sans-serif',
          }}
        >
          <h2 style={{ color: '#34d399', marginBottom: '8px' }}>
            Unable to render portfolio
          </h2>
          <pre
            style={{
              whiteSpace: 'pre-wrap',
              fontSize: '12px',
              color: '#fca5a5',
              background: '#111827',
              padding: '12px',
              borderRadius: '8px',
            }}
          >
            {String(this.state.error?.message || this.state.error)}
          </pre>
        </div>
      );
    }
    return this.props.children;
  }
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <PortfolioErrorBoundary>
      <App />
    </PortfolioErrorBoundary>
  </React.StrictMode>
);
