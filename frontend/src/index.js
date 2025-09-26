// Check if we're in a React app (has root element) or using static HTML
const rootElement = document.getElementById("root");

if (rootElement) {
  // Only load React if root element exists
  import("react").then((React) => {
    import("react-dom/client").then((ReactDOM) => {
      import("./App").then((App) => {
        import("./index.css");
        
        const root = ReactDOM.createRoot(rootElement);
        root.render(
          React.createElement(React.StrictMode, null, React.createElement(App.default))
        );
      });
    });
  });
} else {
  // Static HTML mode - no React needed
  console.log("Running in static HTML mode");
}
