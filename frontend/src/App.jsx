import React from 'react'
import { BrowserRouter, Routes, Route} from 'react-router-dom'
import Landingpage from './pages/Landingpage.jsx'
import './index.css';
import 'remixicon/fonts/remixicon.css'

const App = () => {
  return (
    <div className='overflow-x-hidden'>
        <Routes>
          <Route path='/' element={<Landingpage/>}/>
        </Routes>
    </div>
  )
}

export default App
