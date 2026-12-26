import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

class AppErrorBoundary extends React.Component {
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
        <div className="min-h-screen bg-[#0A0F0B] text-[#F5F5F3] flex items-center justify-center p-6">
          <div className="max-w-lg rounded-2xl border border-red-400/30 bg-black/60 p-6 font-mono text-xs">
            <p className="text-red-300 uppercase tracking-widest mb-2">
              Render Error
            </p>
            <p className="text-white/90 break-words">
              {String(this.state.error?.message || this.state.error)}
            </p>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AppErrorBoundary>
      <App />
    </AppErrorBoundary>
  </React.StrictMode>
);
