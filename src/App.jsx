import { BrowserRouter, Routes, Route } from 'react-router-dom'

import './App.css'
import Home from './Pages/Home'
import Products from './Pages/Products'
import Login from './Common/Login'
import NotFound from './Pages/Error'
import Location from './Common/Location'
import RootLayout from './Common/RootLayout'
import ProductsDetails from './Pages/ProductsDetails'
import About from './Pages/About'
import Contact from './Pages/Contact'
import Register from './Pages/Register'
import ScrollToTop from './Common/Scrolltop'


function App() {
  return (
    <BrowserRouter>
     <ScrollToTop></ScrollToTop>
      <Routes>
        <Route element={<RootLayout></RootLayout>}>    
                <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/login" element={<Login />} />
        <Route path="/products/:id" element={<ProductsDetails></ProductsDetails>}/>

        <Route path="*" element={<NotFound />} />
        <Route path="/location" element={<Location />} />
        <Route path="/about" element={<About></About>}/>
        <Route path="/contact" element={<Contact></Contact>}/>
        <Route path="/Register" element={<Register></Register>}/>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App