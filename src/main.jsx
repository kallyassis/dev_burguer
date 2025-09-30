import { StrictMode } from 'react';
import  { createRoot } from 'react-dom/client';
import { BrowserRouter, } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import {Elements} from '@stripe/react-stripe-js'
import { ThemeProvider } from 'styled-components';


import AppProvider from './hooks';
import { Router } from './routes/index.jsx';
import GlobalStyles from './styles/globalStyles.js';
import stripePromise from './config/stripeConfig.js';
import { standardTheme } from './styles/standard.js';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider theme={standardTheme}>

    <AppProvider>
    <Elements stripe={stripePromise}>
        <BrowserRouter>
          <Router/>
        </BrowserRouter>
    </Elements>
    < GlobalStyles/>
    < ToastContainer autoClose={2000} theme='colored'/>
    </AppProvider>
    
    </ThemeProvider>
  </StrictMode>,
);
