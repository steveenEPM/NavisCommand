import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import './styles/index.css'
import './styles/pagesCenter.css'
import './styles/pagesMnto.css'
import './styles/pagesNgcn.css'
import './styles/pagesOrtns.css'
import './styles/animation.css'
import "./styles/barRight.css"
import "./styles/barTop.css"

import App from './route'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
