
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Header from './medium/Header';
import Presentation from './pages/Presentation';
import Photo from './pages/Photo';
import NotFound from './pages/NotFound';
function App() {
  
  return (
    <>
    <Router>
      <Header />
        <Routes>
            <Route path="/Presentation" element={<Presentation />} />
            <Route path="/Photo" element={<Photo />} />
            <Route path="*" element={<NotFound />} />
        </Routes>
    </Router>
    <div className="bg-violet-600 min-h-screen flex flex-wrap flex-row gap-10 items-center justify-center">
    </div>
    
    </>
    
  );
}

export default App;
