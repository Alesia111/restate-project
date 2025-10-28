import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './components/Contact';
import Properties from './pages/Properties';
import PropertyDetails from './pages/PropertyDetails';
import AddListing from './pages/AddListing';
import SignUp from './pages/SignUp';
import SignIn from './pages/SignIn';
import PrivacyPolicy from './pages/PrivacyPolicy';
import Search from './pages/Search';

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/properties" element={<Properties />} />
        <Route path="/listing/:id" element={<PropertyDetails />} />
        <Route path="/add-listing" element={<AddListing />} />
        <Route path="/sign-up" element={<SignUp />} />
        <Route path="/sign-in" element={<SignIn />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/search" element={<Search />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
