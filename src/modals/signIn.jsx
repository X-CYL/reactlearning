

import { useState } from "react";

const SignIn = ({ isVisible, onClose }) => {

    // Les useState doivent être en haut du composant
    const [signin, setSignin] = useState("");
    const [pass, setPass] = useState("");
    const [errName, setErrName] = useState("");
    const [errPass, setErrPass] = useState("");
    const[showPassword, setShowPassword]= useState(false)

    const HandleSubmit = (e) => {
        e.preventDefault();

        const ctrlName = /^[a-zA-ZÀ-ÿ'-]+$/;
        const ctrlPass = /^(?=.*[a-zA-Z])(?=.*\d).{8,}$/;

        // Vérification du nom
        if (!ctrlName.test(signin)) {
            setErrName("Le texte n'est pas conforme");
            return;
        }

        // Vérification du mot de passe
        if (!ctrlPass.test(pass)) {
            setErrPass("Le mot de passe doit contenir au moins 8 caractères, une lettre et un chiffre");
            return;
        }

        // Tout est valide
        setErrName("");
        setErrPass("");
        setSignin("");
        setPass("");
        onClose();
    };

    const handleClose = (e) => {
        if (e.target.id === "wrapper") onClose();
    };

    if (!isVisible) return null;

    return (
        <div
            id="wrapper"
            onClick={handleClose}
            className="fixed inset-0 bg-black bg-opacity-25 backdrop-blur-sm flex justify-center items-center"
        >
            <div className="w-full max-w-[600px] flex flex-col items-center">
                <div className="w-full max-w-xl px-4 flex flex-col ml-auto">
                    <button onClick={onClose} className="text-white text-xl ml-auto">
                        X
                    </button>
                </div>

                <form onSubmit={HandleSubmit} className="w-full border p-4 sm:p-6 rounded-md bg-blue-300">

                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2">
                            S'identifier
                        </label>

                        <input
                            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700"
                            type="text"
                            placeholder="Pseudo"
                            value={signin}
                            onChange={(e) => {
                                setSignin(e.target.value);
                                setErrName("");
                            }}
                        />
                        {errName && (
                            <p style={{ color: "red" }}>{errName}</p>
                        )}
                    </div>

                    <div className="mb-6">
                        <label className="block text-gray-700 text-sm font-bold mb-2">
                            Password
                        </label>
                        <div className="relative flex items-center ">
                            <p type="button"
                           onClick={() => setShowPassword(!showPassword)} className="absolute right-3 text-center cursor-pointer">⏿</p>
                            <input
                            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700"
                            type={showPassword ? "text" : "password"}
                            placeholder="******************"
                            value={pass}
                            onChange={(e) => {
                                setPass(e.target.value);
                                setErrPass("");
                            }}
                        />
                        </div>
                        

                        {errPass && (
                            <p style={{ color: "red" }}>{errPass}</p>
                        )}
                    </div>

                    <button
                        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                        type="submit"
                    >
                        Sign In
                    </button>

                </form>
            </div>
        </div>
    );
};

export default SignIn;