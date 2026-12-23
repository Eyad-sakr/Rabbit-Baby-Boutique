import { BrowserRouter } from "react-router-dom";
import { createRoot } from "react-dom/client";
import "./index.css";
import { Toaster } from "react-hot-toast";
import App from "./App.tsx";
import ShoppingCartProvider from "./Context/ShoppingCartContext.js";

createRoot(document.getElementById("root")!).render(
  // <React.StrictMode>
  <>
  <BrowserRouter>
    <Toaster />
     <ShoppingCartProvider>
      <App />
    </ShoppingCartProvider>
    </BrowserRouter>
    </>
  // </React.StrictMode>
);