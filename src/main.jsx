import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import './assets/img/favicon/favicon.ico'
import './assets/vendor/fonts/remixicon/remixicon.css'
import './assets/vendor/fonts/flag-icons.css'
import './assets/vendor/libs/node-waves/node-waves.css'
import './assets/vendor/css/rtl/core.css'
import './assets/css/demo.css'
import './assets/vendor/libs/perfect-scrollbar/perfect-scrollbar.css'
import './assets/vendor/libs/typeahead-js/typeahead.css'
import './assets/vendor/js/helpers.js'
import './assets/js/config.js'
import './assets/vendor/libs/jquery/jquery.js'
import './assets/vendor/libs/popper/popper.js'
import './assets/vendor/js/bootstrap.js'
import './assets/vendor/libs/node-waves/node-waves.js'
import './assets/vendor/libs/perfect-scrollbar/perfect-scrollbar.js'
import './assets/vendor/libs/hammer/hammer.js'
import './assets/vendor/libs/i18n/i18n.js'
import './assets/vendor/libs/typeahead-js/typeahead.js'
import './assets/vendor/js/menu.js'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'remixicon/fonts/remixicon.css';
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
        <App />
    </BrowserRouter>
  </StrictMode>,
)
  