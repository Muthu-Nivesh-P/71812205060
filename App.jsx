import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { UrlProvider } from './context/UrlContext';
import UrlShortener from './pages/UrlShortener/UrlShortener';
import Statistics from './pages/Statistics/Statistics';
import Redirect from './pages/Redirect/Redirect';
import './App.css';

function App() {
  return (
    <UrlProvider>
      <Router>
        <div className="App">
          <nav>
            <Link to="/">URL Shortener</Link>
            <Link to="/statistics">Statistics</Link>
          </nav>
          <Routes>
            <Route path="/" element={<UrlShortener />} />
            <Route path="/statistics" element={<Statistics />} />
            <Route path="/:shortcode" element={<Redirect />} />
          </Routes>
        </div>
      </Router>
    </UrlProvider>
  );
}

export default App;