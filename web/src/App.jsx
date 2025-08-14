import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import DashboardLayout from './layouts/DashboardLayout';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        {/* Add more routes later (e.g., /pos) */}
        <Route path='/pos' element={<DashboardLayout/>}/>
      </Routes>
    </Router>
  );
}

export default App;