
import React, { useState } from 'react';
import {Link} from 'react-router-dom';
import SignUp from '../modals/SignUp';
import SignIn from '../modals/signIn';
const Header = () => {      
    const [signupModal, setSignupModal] = useState(false);
    const [signinModal, setSigninModal] = useState(false);
    
    return (
        <>
        <header className="bg-green-500 shadow">

      <nav className="max-w-7xl mx-auto py-6 px-4
        flex flex-wrap justify-between items-center gap-9">

        <Link to="/">Accueil</Link>

        <Link to="/Presentation">Présentation</Link>

        <Link to="/Photo">Photo</Link>
        <Link to="/PressArticles">Articles de presse</Link>

        <button onClick={() => setSignupModal(true)}>Sign Up</button>
        <button onClick={() => setSigninModal(true)}>Sign in</button>

      </nav>

    </header>
    <SignUp isVisible={signupModal} onClose={() => setSignupModal(false)}/>
    <SignIn isVisible={signinModal} onClose={() => setSigninModal(false)}/>
    </>
        
    );
};
export default Header;