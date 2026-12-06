import React from "react";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error("Portfolio rendering error:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="error-boundary">
          <span className="section-eyebrow">SOMETHING WENT WRONG</span>
          <h1>Unable to display this page.</h1>
          <p>Please refresh the page to try again.</p>
          <button onClick={() => window.location.reload()}>Refresh Page</button>
        </main>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
