import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import LogInForm from './micro/logInForm';
import CreateLog from './micro/CreateLog';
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
            <Route path="/page3" element={<h1>Page 3</h1>} />
            <Route path="*" element={<NotFound />} />
        </Routes>
    </Router>
    <div className="bg-violet-600 min-h-screen flex flex-wrap flex-row gap-10 items-center justify-center">
        <LogInForm />
        <CreateLog />
    </div>
    </>
    
  );
}

export default App;
