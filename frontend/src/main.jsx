import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import store from './store';
import { UIProvider } from './context/UIContext.jsx';
import App from './App';
import './index.css'; // ama ./styles/index.css haddii folder jiro

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <Provider store={store}>
            <BrowserRouter>
                <UIProvider>
                    <App />
                </UIProvider>
            </BrowserRouter>
        </Provider>
    </React.StrictMode>
);