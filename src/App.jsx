
import './App.css';

import {
    BrowserRouter,
    Routes,
    Route
} from 'react-router-dom';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Services from './components/Services';
import About from './components/About';
import Results from './components/Results';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import AppointmentModal from './components/AppointmentModal';
import Footer from './components/Footer';

import AdminDashboard from './pages/AdminDashboard';
import AdminLogin from './pages/AdminLogin';

function Home() {
    return (
        <>
            <Navbar />
            <Hero />
            <Stats />
            <Services />
            <About />
            <Results />
            <Testimonials />
            <Pricing />
            <FAQ />
            <Contact />
            <AppointmentModal />
            <Footer />
        </>
    );
}

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/admin-login" element={<AdminLogin />} />
                <Route path="/admin" element={<AdminDashboard />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
