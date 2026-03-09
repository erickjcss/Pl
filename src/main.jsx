import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import H from './components/H.jsx';
import Button from './components/Button.jsx';
import { createBrowserRouter, RouterProvider } from "react-router-dom";

const router = createBrowserRouter([
  {
    path: '/',
    element: <H />,
  },
  {
    path: 'button', 
    element: <Button text="Click Me" text2="Another Text" /> 
  }
]);

const root = createRoot(document.getElementById('root'));
root.render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
