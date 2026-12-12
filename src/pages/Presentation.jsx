import Logo from '../media/React.png';
import H1title from '../micro/H1title';
import InputComp from '../micro/InputComp';
import Button from '../micro/button'
const Presentation = () => {
  return (

    <div>
        <div className="bg-[#455969] min-h-screen flex flex-col items-center justify-center">
            <h1 className="text-4xl font-bold text-white text-center mb-4">Welcome to the Presentation Page</h1>
            <div>
                <p className="text-lg text-white text-center">Voici ma page de presentation, il s'agit en fait de faire une présentation de mon application,
                    je me suis en effet remis a coder avec React </p>
            </div>
            <div className="flex flex-col items-center justify-center">
                <img src={Logo} alt="React Logo" className="w-36 h-36" />
            </div>
            <p className="text-lg text-white text-center">et j'avoue, ce n'est pas évident de m'y remettre <br/>
            cela dit, je m'en sert pour travailler mes acquis et développer un truc qui ne sert à rien a part à apprendre <br/>
            ------------------------------------------------------</p>
            <div>
                <H1title 
                text="C'est ici que vous pouvez enregistrer votre photo avec son article"
                className="text-2xl text-yellow-300 text-center font-bolt"/>
            </div>
            <form className="flex flex-col gap-3">
                <div className="grid grid-cols-2 gap-4 ">
                    <div>
                        <InputComp
                        labelName="Titre de la photo"
                        className="w-full border rounded p-2 bg-zinc-300"
                        type="text"
                        placeholder="Votre titre ici"/>
                    </div>
                    <div>
                        <InputComp
                        labelName="court commentaire"
                        className="w-full border rounded p-2 bg-zinc-300"
                        type="text"
                        placeholder="description"/>
                    </div>
                    <div>
                        <InputComp
                        labelName="article sur la photo"
                        className="w-full border rounded p-2 bg-zinc-300"
                        type="textarea"
                        placeholder="Votre article ici"/>
                    </div>
                    <div>
                        <InputComp
                        labelName="photo"
                        className="w-full border rounded p-2 bg-zinc-300"
                        type="file"/>
                    </div>
                </div>
              <button
                        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded w-64"
                        type="submit"
                    >
                        Envoyer
                    </button>
                
            </form>
        </div>
    </div> 
  );
};

export default Presentation;    