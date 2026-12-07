
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Header from './medium/Header';
import Presentation from './pages/Presentation';
import Photo from './pages/MoiPic';
import NotFound from './pages/NotFound';
import PressArticles from './pages/PressArticles';
function App() {
  
  return (
    <>
    <Router>
      <Header />
        <Routes>
            <Route path="/Presentation" element={<Presentation />} />
            <Route path="/Photo" element={<Photo />} />
            <Route path="/PressArticles" element={<PressArticles />} />
            <Route path="*" element={<NotFound />} />
        </Routes>
    </Router>
    </>
    
  );
}

export default App;
