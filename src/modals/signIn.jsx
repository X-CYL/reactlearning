


import { useState } from "react";

const SignIn = ({ isVisible, onClose, onLogin }) => {

    const [signin, setSignin] = useState("");
    const [pass, setPass] = useState("");
    const [errName, setErrName] = useState("");
    const [errPass, setErrPass] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const HandleSubmit = async (e) => {
        e.preventDefault();

        const ctrlName = /^[a-zA-ZÀ-ÿ0-9_'-]{2,30}$/;
        const ctrlPass = /^(?=.*[a-zA-Z])(?=.*\d).{8,}$/;

        // Vérification du pseudo
        if (!ctrlName.test(signin)) {
            setErrName("Le pseudo n'est pas conforme");
            return;
        }

        // Vérification du mot de passe
        if (!ctrlPass.test(pass)) {
            setErrPass("Le mot de passe doit contenir au moins 8 caractères, une lettre et un chiffre");
            return;
        }

        setErrName("");
        setErrPass("");
        setLoading(true);

        try {

            // Envoyer les identifiants au backend
            const response = await fetch("http://localhost:3000/api/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include",
                body: JSON.stringify({
                    pseudo: signin,
                    pass: pass
                })
            });

            const data = await response.json();

            if (!response.ok) {

                setErrName(data.message || "Identifiants incorrects");
                return;
            }

            // Connexion réussie
            console.log("Utilisateur connecté :", data.user);

            // Transmettre les informations au composant parent
            if (onLogin) {
                onLogin(data.user);
            }

            // Réinitialiser le formulaire
            setSignin("");
            setPass("");

            // Fermer la fenêtre de connexion
            onClose();

        } catch (error) {

            console.error("Erreur connexion :", error);
            setErrName("Impossible de contacter le serveur");

        } finally {
            setLoading(false);
        }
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
                    <button
                        onClick={onClose}
                        className="text-white text-xl ml-auto"
                    >
                        X
                    </button>
                </div>

                <form
                    onSubmit={HandleSubmit}
                    className="w-full border p-4 sm:p-6 rounded-md bg-blue-300"
                >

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

                        <div className="relative flex items-center">

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 text-center cursor-pointer"
                            >
                                ⏿
                            </button>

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
                        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded disabled:opacity-50"
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? "Connexion..." : "Sign In"}
                    </button>

                </form>
            </div>
        </div>
    );
};

export default SignIn;
