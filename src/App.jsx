import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './homepage/homepage.jsx';
import About from './aboutus/aboutSection.jsx';
import Product from './homepage/product.jsx';
import ProductSection from './products/product-section.jsx';
import OurRecipe from './recipe/recipe-section.jsx';

function App() {
  return (
    <BrowserRouter>
      <div>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path='/products' element={<ProductSection/>}/>
          <Route path='/recipes' element={<OurRecipe/>}/>
        </Routes>
      </div>
    </BrowserRouter>
  );
}
export default App;