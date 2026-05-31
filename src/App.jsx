import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';

function App() {
  return (
    <div className="hexlane-app">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          {/* Add other routes (Services, Work, About, Contact) here later */}
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
