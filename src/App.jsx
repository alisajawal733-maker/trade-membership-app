



import React from 'react';
import TradeNavbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Signup from './components/Signup';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import Booking from './components/Booking';
import Support from './components/Support';
import Footer from './components/Footer';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <>
      <TradeNavbar />
      <Hero />
      <Services />
      <Signup />
      <Login />
      <Dashboard />
      <Booking />
      <Support />
      <Footer />
    </>
  );
}

export default App;