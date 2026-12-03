import Header from '../medium/Header';

const Acceuil = () => {
  return (
    <>
    <Header />
    <div className="bg-violet-600 min-h-screen flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold text-white mb-8">Bienvenue sur notre application</h1>
      <p className="text-lg text-white mb-4">Connectez-vous pour accéder à votre compte.</p>
    </div>
    </>
    
  );
};

export default Acceuil;