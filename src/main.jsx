import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter , Routes , Route } from 'react-router-dom'

import Navegador from './componentes/Navegador'
import Primero from './Primero'
import Segundo from './Segundo'
import Tercero from './Tercero'
import Cuarto from './Cuarto'
import Quinto from './Quinto'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Primero/>}></Route>
        <Route path='/Segundo' element={<Segundo/>}></Route>
        <Route path='/Tercero' element={<Tercero/>}></Route>
        <Route path='/Cuarto' element={<Cuarto/>}></Route>
        <Route path='/Quinto' element={<Quinto/>}></Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
  )
