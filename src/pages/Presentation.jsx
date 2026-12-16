
import { useState, useEffect } from 'react';

import Logo from '../media/React.png';
import H1title from '../micro/H1title';
import InputComp from '../micro/InputComp';

const Presentation = () => {

    // États du formulaire
    const [title, setTitle] = useState('');
    const [alt, setAlt] = useState('');
    const [content, setContent] = useState('');
    
    const [picture, setPicture] = useState(null);
    console.log(title);
    console.log(alt);
    console.log(content)
    console.log(picture);

    // Aperçu de la photo
    const [imageUrl, setImageUrl] = useState(null);

    // Création et nettoyage de l'URL temporaire
    useEffect(() => {

        if (!picture) {
            setImageUrl(null);
            return;
        }

        const url = URL.createObjectURL(picture);

        setImageUrl(url);

        return () => {
            URL.revokeObjectURL(url);
        };

    }, [picture]);

    

    // Envoi du formulaire
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!picture) {
            alert('Veuillez sélectionner une photo');
            return;
        }

        const formData = new FormData();

        formData.append("title",title);
        formData.append("alt",alt);
        formData.append("content",content);
        formData.append("picture",picture);

        try {

            const response = await fetch(
                'http://localhost:3000/api/articles',
                {
                    method: 'POST',
                    body: formData
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Erreur lors de l’envoi');
            }

            alert('Article créé avec succès !');

            console.log(data);

            // Réinitialisation
            setTitle('');
            setAlt('');
            setContent('');
            setPicture(null);

        } catch (error) {

            console.error(error);
            alert(error.message);

        }
    };

    return (

        <div className="bg-[#455969] min-h-screen flex flex-col items-center justify-center p-6">

            <h1 className="text-4xl font-bold text-white text-center mb-4">
                Welcome to the Presentation Page
            </h1>

            <p className="text-lg text-white text-center">
                Voici ma page de présentation, il s'agit en fait de faire
                une présentation de mon application, je me suis en effet
                remis à coder avec React.
            </p>

            <div className="flex flex-col items-center justify-center my-4">
                <img
                    src={Logo}
                    alt="React Logo"
                    className="w-36 h-36"
                />
            </div>

            <p className="text-lg text-white text-center mb-6">
                Et j'avoue, ce n'est pas évident de m'y remettre.
                <br />
                Cela dit, je m'en sers pour travailler mes acquis
                et développer un truc qui ne sert à rien à part à apprendre.
            </p>

            <div className="mb-6">
                <H1title
                    text="C'est ici que vous pouvez enregistrer votre photo avec son article"
                    className="text-2xl text-yellow-300 text-center font-bold"
                />
            </div>

            <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-4 w-full max-w-3xl"
            >

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                    <InputComp
                        labelName="Titre de la photo"
                        className="w-full border rounded p-2 bg-zinc-300 text-black"
                        type="text"
                        placeholder="Votre titre ici"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />

                    <InputComp
                        labelName="Court commentaire"
                        className="w-full border rounded p-2 bg-zinc-300 text-black"
                        type="text"
                        placeholder="Votre description"
                        value={alt}
                        onChange={(e) => setAlt(e.target.value)}
                    />

                    <InputComp
                        labelName="Article sur la photo"
                        className="w-full border rounded p-2 bg-zinc-300 text-black"
                        type="textarea"
                        placeholder="Votre article ici"
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                    />
  
                    <div className="flex flex-col gap-3">

                        <InputComp
                            labelName="Sélectionner une photo"
                            className="w-full border rounded p-2 bg-zinc-300 text-black"
                            type="file"
                            accept="image/*"
                            id="picture"
                            onChange={(e) => setPicture(e.target.files[0])}
                        />

                        {imageUrl && (
                            <img
                                src={imageUrl}
                                alt="Aperçu de la photo"
                                className="w-40 h-40 object-cover rounded shadow-lg"
                            />
                        )}

                    </div>

                </div>

                <button
                    className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded w-64 mx-auto"
                    type="submit"
                >
                    Envoyer
                </button>

            </form>

        </div>
    );
};

export default Presentation;
