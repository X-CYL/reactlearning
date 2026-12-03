
import {BrowserRouter as Route,Link} from 'react-router-dom';
const Header = () => {      

    return (
            <header className="bg-green-500 shadow">

      <nav className="max-w-7xl mx-auto py-6 px-4
        flex flex-wrap justify-between items-center gap-9">

        <Link to="/">Accueil</Link>

        <Link to="/Presentation">Présentation</Link>

        <Link to="/Photo">Photo</Link>

        <Link to="/page3">Page 3</Link>

      </nav>

    </header>
    );
};

export default Header;