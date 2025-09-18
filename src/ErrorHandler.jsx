import React from "react";

class ErrorHandler extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null };
    }
    static getDerivedStateFromError(error) {
        return { hasError: true, error: error };
    }
    componentDidCatch(error, errorInfo) {
        console.error("Error caught by ErrorHandler:", error, errorInfo);
    }
    render() {
        if (this.state.hasError) {
            return (
                <div style={{ padding: '1rem', backgroundColor: '#fdd', color: '#900' }}>
                    <h2>Something went wrong.</h2>
                    <pre>{this.state.error && this.state.error.toString()}</pre>
                    <button>Customer support</button>
                </div>
            );
        }
        return this.props.children;
    }
}
export default ErrorHandler;