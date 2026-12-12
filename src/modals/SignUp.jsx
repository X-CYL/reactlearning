

import { useState } from 'react';

const SignUp = ({ isVisible, onClose }) => {

    const [pseudo, setPseudo] = useState("");
    const [email, setEmail] = useState("");
    const [curpass, setCurPass] = useState("");
    const [reCurPass, setReCurPass] = useState("");

    // Messages d'erreur indépendants
    const [errPseudo, setErrPseudo] = useState("");
    const [errMail, setErrMail] = useState("");
    const [errPass, setErrPass] = useState("");
    const [errRepeatPass, setErrRepeatPass] = useState("");

    // Affichage des mots de passe
    const [showPassword, setShowPassword] = useState(false);
    const [showRepeatPassword, setShowRepeatPassword] = useState(false);


    const HandleSubmit = (e) => {
        e.preventDefault();

        // Réinitialisation des erreurs avant validation
        setErrPseudo("");
        setErrMail("");
        setErrPass("");
        setErrRepeatPass("");

        const ctrlMail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        const ctrlPass = /^(?=.*[a-zA-Z])(?=.*\d).{8,}$/;
        const ctrlPseudo = /^[a-zA-ZÀ-ÿ'-]+$/;

        // Vérification du pseudo
        if (!ctrlPseudo.test(pseudo.trim())) {
            setErrPseudo("Votre pseudo contient des caractères non valides");
            return;
        }

        // Vérification de l'email
        if (!ctrlMail.test(email.trim())) {
            setErrMail("Votre email n'est pas valide");
            return;
        }

        // Vérification du mot de passe
        if (!ctrlPass.test(curpass)) {
            setErrPass("Votre mot de passe n'est pas valide");
            return;
        }

        // Vérification de la confirmation du mot de passe
        if (curpass !== (reCurPass)) {
            setErrRepeatPass("Les deux mots de passe ne sont pas identiques");
            return;
        }

        /* Ici se trouvera le fetch pour envoyer les données à l'API */

        // Réinitialisation après inscription réussie
        setPseudo("");
        setEmail("");
        setCurPass("");
        setReCurPass("");

        setErrPseudo("");
        setErrMail("");
        setErrPass("");
        setErrRepeatPass("");

        setShowPassword(false);
        setShowRepeatPassword(false);

        onClose();
    };


    const handleClose = (e) => {
        if (e.target.id === "wrapper") {
            onClose();
        }
    };


    if (!isVisible) return null;


    return (
        <div
            id="wrapper"
            onClick={handleClose}
            className="fixed inset-0 z-50 bg-black/25 backdrop-blur-sm flex justify-center items-center p-3"
        >

            <div className="w-full max-w-[600px] max-h-[90vh] overflow-y-auto">

                <div className="flex justify-end">
                    <button
                        type="button"
                        onClick={onClose}
                        className="text-white text-xl"
                    >
                        X
                    </button>
                </div>


                <form
                    onSubmit={HandleSubmit}
                    noValidate
                    className="w-full border p-3 sm:p-5 rounded-md bg-blue-300"
                >

                    {/* PSEUDO */}
                    <div className="mb-4">

                        <label htmlFor="pseudo" className="block font-bold mb-2">
                            Pseudo
                        </label>

                        <input
                            className="w-full border rounded p-2"
                            id="pseudo"
                            type="text"
                            placeholder="Pseudo"
                            value={pseudo}
                            onChange={(e) => {
                                setPseudo(e.target.value);
                                setErrPseudo("");
                            }}
                        />

                        {errPseudo && (
                            <p className="text-red-500 text-sm mt-1">
                                {errPseudo}
                            </p>
                        )}

                    </div>


                    {/* EMAIL */}
                    <div className="mb-4">

                        <label htmlFor="email" className="block font-bold mb-2">
                            E-mail
                        </label>

                        <input
                            className="w-full border rounded p-2"
                            id="email"
                            type="email"
                            placeholder="E-mail"
                            value={email}
                            onChange={(e) => {
                                setEmail(e.target.value);
                                setErrMail("");
                            }}
                        />

                        {errMail && (
                            <p className="text-red-500 text-sm mt-1">
                                {errMail}
                            </p>
                        )}

                    </div>
                    
                    {/* PASSWORD */}
                    <div className="mb-4">

                        <label htmlFor="new_password" className="block font-bold mb-2">
                            Password
                        </label>

                        <div className="relative">

                            <input
                                className="w-full border rounded p-2 pr-12"
                                id="new_password"
                                type={showPassword ? "text" : "password"}
                                placeholder="***********"
                                value={curpass}
                                onChange={(e) => {
                                    setCurPass(e.target.value);
                                    setErrPass("");
                                }}
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer"
                            >
                                {showPassword ? "🙈" : "👁️"}
                            </button>

                        </div>

                        {errPass && (
                            <p className="text-red-500 text-sm mt-1">
                                {errPass}
                            </p>
                        )}

                    </div>


                    {/* REPEAT PASSWORD */}
                    <div className="mb-4">

                        <label htmlFor="repeat_new_password" className="block font-bold mb-2">
                            Repeat Password
                        </label>

                        <div className="relative">

                            <input
                                className="w-full border rounded p-2 pr-12"
                                id="repeat_new_password"
                                type={showRepeatPassword ? "text" : "password"}
                                placeholder="***********"
                                value={reCurPass}
                                onChange={(e) => {
                                    setReCurPass(e.target.value);
                                    setErrRepeatPass("");
                                }}
                            />

                            <button
                                type="button"
                                onClick={() => setShowRepeatPassword(!showRepeatPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer"
                            >
                                {showRepeatPassword ? "🙈" : "👁️"}
                            </button>

                        </div>

                        {errRepeatPass && (
                            <p className="text-red-500 text-sm mt-1">
                                {errRepeatPass}
                            </p>
                        )}

                    </div>
                    {/* BOUTON INSCRIPTION */}
                    <button
                        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                        type="submit"
                    >
                        Sign Up
                    </button>

                </form>

            </div>
        </div>
    );
};

export default SignUp;
