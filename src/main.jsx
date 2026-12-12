import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import "./components/translation/i18n";
import { setLoaderStatus } from "./utils/appLoader";

// The application bundle has loaded and React is about to render.
setLoaderStatus("Starting EventSpot…");

createRoot(document.getElementById("root")).render(<App />);
