import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Nav from './Nav.jsx'
import First from './first.jsx'
import Second from './second.jsx'
import Third from './third.jsx'
import Fourth from './fourth.jsx'
import Fifth from './fifth.jsx'
import Sixth from './sixth.jsx'
import Seven from './seven.jsx'
import Carousel from './carousel.jsx'
import Eight from './eight.jsx'
import Footer from './footer.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Nav />
    <First />
    <Second />
    <Third />
    <Fourth />
    <Fifth />
    <Sixth />
     <Seven />
    <Carousel />
    <Eight /> 
    <Footer />
  </StrictMode>,
)
