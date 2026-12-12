const InputComp = ({className,type,placeholder, value,text, onChange, labelName}) => {
    return (
        <>
        <label className="text-white">
        {labelName}
        </label>
        <input
        className={className}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}>
        {text}
        </input>
        </>
        
    );
};

export default InputComp;