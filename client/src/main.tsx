import { createRoot } from "react-dom/client";
import App from "./App";
import "./index-fixed.css";
// Temporarily disabling SCSS imports due to compile issues
// import "./styles/globals.scss";

createRoot(document.getElementById("root")!).render(<App />);
