import { useState, useEffect } from 'react';

import Logo from '../media/React.png';
import H1title from '../micro/H1title';
import InputComp from '../micro/InputComp';

const Presentation = () => {

    // Les états du formulaire
    const [title, setTitle] = useState("");
    const [comment, setComment] = useState("");
    const [article, setArticle] = useState("");
    const [photo, setPhoto] = useState(null);

    // URL temporaire pour afficher la photo
    const [imageUrl, setImageUrl] = useState(null);

    // Création et nettoyage de l'URL de la photo
    useEffect(() => {

        if (!photo) {
            setImageUrl(null);
            return;
        }

        const url = URL.createObjectURL(photo);

        setImageUrl(url);

        return () => {
            URL.revokeObjectURL(url);
        };

    }, [photo]);

    // Gestion de l'envoi du formulaire
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Titre :", title);
        console.log("Commentaire :", comment);
        console.log("Article :", article);
        console.log("Photo :", photo);

        alert("Les informations ont bien été récupérées !");
    };

    return (

        <div className="bg-[#455969] min-h-screen flex flex-col items-center justify-center p-6">

            <h1 className="text-4xl font-bold text-white text-center mb-4">
                Welcome to the Presentation Page
            </h1>

            <div>
                <p className="text-lg text-white text-center">
                    Voici ma page de présentation, il s'agit en fait de faire
                    une présentation de mon application, je me suis en effet
                    remis à coder avec React.
                </p>
            </div>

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

                    {/* Titre */}
                    <InputComp
                        labelName="Titre de la photo"
                        className="w-full border rounded p-2 bg-zinc-300 text-black"
                        type="text"
                        placeholder="Votre titre ici"
                        value={title}
                        onChange={(e) => {
                        setTitle(e.target.value);
                        console.log("Titre en cours :", e.target.value);
                    }}
                    />

                    {/* Commentaire */}
                    <InputComp
                        labelName="Court commentaire"
                        className="w-full border rounded p-2 bg-zinc-300 text-black"
                        type="text"
                        placeholder="Votre description"
                        value={comment}
                        onChange={(e) => {setComment(e.target.value);
                            console.log("commentaire :", e.target.value)
                        }}
                    />

                    {/* Article */}
                    <InputComp
                        labelName="Article sur la photo"
                        className="w-full border rounded p-2 bg-zinc-300 text-black"
                        type="textarea"
                        placeholder="Votre article ici"
                        value={article}
                        onChange={(e) => {setArticle(e.target.value);
                            console.log("article :", e.target.value)
                        }}
                    />

                    {/* Photo */}
                    <div className="flex flex-col gap-3">

                        <InputComp
                            labelName="Sélectionner une photo"
                            className="w-full border rounded p-2 bg-zinc-300 text-black"
                            type="file"
                            accept="image/*"
                            id= "picture"
                            onChange={(e) => {
                                const file = e.target.files[0];

                                if (file && file.type.startsWith("image/")) {
                                    setPhoto(file);
                                } else {
                                    setPhoto(null);
                                }
                            }}
                        />

                        {/* Aperçu de la photo */}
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