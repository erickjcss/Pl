import React from "react";
import { createRoot } from 'react-dom/client';
import H from "./components/H.jsx";
import './assets/styles/App.scss';


document.addEventListener("DOMContentLoaded", () => {
    const rootElement = document.getElementById('app');
    if (rootElement) {
        const root = createRoot(rootElement);
        root.render(<H />);
    } else {
        console.error("El elemento con id 'app' no fue encontrasdo.");
    }
});
