import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import LandingPage from './LandingPage'
import StickyCheckoutFooter from './StickyCheckoutFooter'
// import CheckoutJJ from './CheckoutJJ.jsx'
import Checkoutt from './Checkoutt.jsx'
import TermsAndConditions from './components/TermsAndConditions.jsx'
import PrivacyPolicy from './components/PrivacyPolicy.jsx'
import SuccessPage from './components/Successpage.jsx'

function App() {
 

  return (
    <Routes>
      <Route path="/books/ae" element={
        <div className='overflow-x-hidden'>
          <LandingPage />
          <StickyCheckoutFooter />
        </div>
      } />
      <Route path="/books/ae/checkout" element={<Checkoutt />} />
      <Route path='/books/ae/privacy-policy' element={<PrivacyPolicy/>}/>
            <Route path='/books/ae/terms-and-conditions' element={<TermsAndConditions/>}/>
            <Route path='/books/ae/success' element={<SuccessPage />}/>

    </Routes>
  )
}

export default App
