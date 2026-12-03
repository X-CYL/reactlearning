const Button = ({ text, color="blue" }) => {
    const colors = {
    blue: "bg-blue-500 hover:bg-blue-700",
    red: "bg-red-500 hover:bg-red-700",
    green: "bg-green-500 hover:bg-green-700",
    purple: "bg-purple-500 hover:bg-purple-700",
  };
  return (
    <button className={`${colors[color] || colors.blue} text-white font-bold py-2 px-4 rounded-md`}>
      {text}
    </button>
  );
};

export default Button;