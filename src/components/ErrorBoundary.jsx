import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('[Portfolio ErrorBoundary] Caught uncaught error:', error, errorInfo);
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          minHeight: '100svh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: 'var(--cream, #FFF7ED)',
          color: 'var(--blue, #285991)',
          padding: '32px',
          fontFamily: 'var(--sans, "DM Sans", sans-serif)',
          textAlign: 'center'
        }}>
          <h2 style={{ fontSize: '24px', marginBottom: '12px', color: 'var(--blue-dark, #174276)', fontWeight: 700 }}>
            Action Required: Portfolio View Recovery
          </h2>
          <p style={{ maxWidth: '480px', color: 'rgba(40, 89, 145, 0.85)', marginBottom: '24px', lineHeight: 1.5, fontWeight: 500 }}>
            A component encountered an unexpected interruption. Reload to restore the portfolio immediately.
          </p>
          <button
            onClick={this.handleReload}
            style={{
              padding: '10px 22px',
              backgroundColor: 'var(--blue, #285991)',
              color: 'var(--cream, #FFF7ED)',
              border: '2px solid var(--blue-dark, #174276)',
              borderRadius: '10px',
              fontWeight: 600,
              whiteSpace: 'nowrap',
              cursor: 'pointer',
              boxShadow: '0 6px 18px rgba(10, 25, 55, 0.22)'
            }}
          >
            Reload Portfolio
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
