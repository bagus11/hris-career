import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'

// Import Bootstrap CSS
import 'bootstrap/dist/css/bootstrap.min.css'

// Import Remix Icons
import 'remixicon/fonts/remixicon.css'

// Import template CSS files (pastikan file-file ini ada di folder assets)
// Jika file tidak ada, comment out yang tidak ada
import './assets/vendor/fonts/flag-icons.css'
import './assets/vendor/libs/pickr/pickr-themes.css'
import './assets/vendor/libs/node-waves/node-waves.css'
import './assets/vendor/css/rtl/core.css'
import './assets/vendor/css/rtl/theme-default.css'
import './assets/css/demo.css'
import './assets/vendor/libs/datatables-bs5/datatables.bootstrap5.css'
import './assets/vendor/libs/perfect-scrollbar/perfect-scrollbar.css'
import './assets/vendor/libs/typeahead-js/typeahead.css'
import './assets/vendor/css/pages/page-auth.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  // <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  // </StrictMode>, 
)