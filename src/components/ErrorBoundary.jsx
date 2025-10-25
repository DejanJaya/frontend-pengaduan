import React from "react";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error("🧯 Caught by ErrorBoundary:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="text-center p-4">
          <h4>Terjadi kesalahan saat menampilkan data.</h4>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
