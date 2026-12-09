import {useState} from 'react'
const SignUp = ({isVisible, onClose}) => {
    const [pseudo, setPseudo] = useState("")
    const [email, setEmail] = useState("")
    const [curpass, setCurPass] = useState("")
    const [reCurPass, setReCurpass] =useState("")
    const [errMail, setErrMail] =useState("")
    const [errPass, setErrPass] = useState("")
    const [errPseudo, setErrPseudo] = useState()
    const[showPassword, setShowPassword] = useState(false)

    console.log(pseudo);
    console.log(email);
    console.log(curpass);
    console.log(reCurPass);
    
    const HandleSubmit = e => {
        e.preventDefault();
        const ctrlMail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const ctrlPass = /^(?=.*[a-zA-Z])(?=.*\d).{8,}$/;
        const ctrlPseudo = /^[a-zA-ZÀ-ÿ'-]+$/;
        console.log("mo email est ",email)
        console.log("mon mot de passe est:  ",curpass)

        if(!ctrlPseudo.test(pseudo)){
            setErrPseudo ("votre pseudo contient des caractères non valides");
        return;
        }
        setErrPseudo("");
        if(!ctrlMail.test(email)){
            setErrMail ("Votre email n'est pas valide");
            console.log("Email récupéré :", JSON.stringify(email));
            console.log("Résultat regex :", ctrlMail.test(email.trim()));
        return;
        }
        setErrMail("");
        if(!ctrlPass.test(curpass)){
            setErrPass ("votre mot de passe n'est pas valide");
        return;
        }
        setErrPass("")
        if(curpass !== reCurPass) {
            setErrPass ("les deux mails ne sont pas identiques");
        return;
    }
    setReCurpass("")
    onClose()
    };   

    
const handleClose = (e) => {
    if (e.target.id === "wrapper") onClose();
    
  }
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
                    onClick={onClose}
                    className="text-white text-xl"
                >
                    X
                </button>
            </div>

            <form onSubmit={HandleSubmit} noValidate className="w-full border p-3 sm:p-5 rounded-md bg-blue-300"
                    >
                <div className="mb-4">
                    <label htmlFor="pseudo" className="block font-bold mb-2">
                        Pseudo
                    </label>

                    <input
                        className="w-full border rounded p-2"
                        id="pseudo"
                        type="text"
                        placeholder="Pseudo"
                        onChange={(e) => {
                                setPseudo(e.target.value);
                                setErrPseudo("");
                            }}
                            
                    />
                    {errPseudo && (
                            <p style={{ color: "red" }}>{errPseudo}</p>
                        )}
                </div>
                <div className="mb-4">
                    <label htmlFor="email" className="block font-bold mb-2">
                        E-mail
                    </label>

                    <input
                        className="w-full border rounded p-2"
                        id="email"
                        type="email"
                        placeholder="E-mail"
                        onChange={(e) => {
                                setEmail(e.target.value);
                                setErrMail("");
                            }}
                    />
                    {errMail && (
                            <p style={{ color: "red" }}>{errMail}</p>
                        )}
                </div>

                <div className="mb-4">
                    <label htmlFor="new_password" className="block font-bold mb-2">
                        Password
                    </label>
                    <div className="relative flex items-center ">
                        <p type="button"
                           onClick={() => setShowPassword(!showPassword)} className="absolute right-3 text-center cursor-pointer">⏿</p>
                    <input
                        className="w-full border rounded p-2"
                        id="new_password"
                        type={showPassword ? "text" : "password"}
                        placeholder="***********"
                        onChange={(e) => {
                                setCurPass(e.target.value);
                                setErrPass("");
                                
                            }}
                    />
                    
                    {errPass && (
                            <p style={{ color: "red" }}>{errPass}</p>
                        )}
                    </div>
                    
                </div>

                <div className="mb-4">
                    <label htmlFor="repeat_new_password" className="block font-bold mb-2">
                        Repeat Password
                    </label>

                    <input
                        className="w-full border rounded p-2"
                        id="repeat_new_password"
                        type="password"
                        placeholder="***********"
                        onChange={(e) => {
                                setReCurpass(e.target.value);
                                setErrPass("");
                            }}
                    />
                    {errPass && (
                            <p style={{ color: "red" }}>{errPass}</p>
                        )}
                </div>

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