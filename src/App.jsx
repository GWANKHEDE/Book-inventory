import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import LandingPage from './pages/LandingPage';
import BookDetailsPage from './pages/BookDetailsPage';
import BookFormPage from './pages/BookFormPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<LandingPage />} />
          <Route path="book/:id" element={<BookDetailsPage />} />
          <Route path="add" element={<BookFormPage />} />
          <Route path="edit/:id" element={<BookFormPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
