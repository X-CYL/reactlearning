import Logo from '../media/React.png';
const Presentation = () => {
  return (

    <div>
        <div className="bg-violet-600 min-h-screen flex flex-col items-center justify-center">
            <h1 className="text-4xl font-bold text-white mb-4">Welcome to the Presentation Page</h1>
        <div>
            <p className="text-lg text-white text-center">Voici ma page de presentation, il s'agit en fait de faire une présentation de mon application,
            je me suis en effet remis a coder avec React </p>
        </div>
        <div className="flex flex-col items-center justify-center">
            <img src={Logo} alt="React Logo" className="w-36 h-36" />
        </div>
        <p className="text-lg text-white">et j'avoue, ce n'est pas évident de m'y remettre</p>
    </div>
    </div> 
  );
};

export default Presentation;    