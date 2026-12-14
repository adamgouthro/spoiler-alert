import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from "react-router";
import Home from './components/Home';
import MovieDetails from './components/MovieDetails'
import Nav from './components/Nav'
import DirectorDetails from './components/DirectorDetails';
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';

createRoot(document.getElementById('root')!).render(

  <StrictMode>
  <BrowserRouter>
  <Nav/>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/spoileralert/:id" element={<MovieDetails />} />
      <Route path="/director/:id" element={<DirectorDetails />} />
    </Routes>
  </BrowserRouter>
  </StrictMode>
)
