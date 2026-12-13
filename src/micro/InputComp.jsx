const InputComp = ({
    className,
    type,
    placeholder,
    value,
    onChange,
    labelName,
    accept
}) => {

    return (

        <div className="flex flex-col gap-2">

            <label className="text-white">
                {labelName}
            </label>

            {type === "textarea" ? (

                <textarea
                    className={className}
                    placeholder={placeholder}
                    value={value}
                    onChange={onChange}
                    rows={5}
                />

            ) : (

                <input
                    className={className}
                    type={type}
                    placeholder={placeholder}
                    value={type === "file" ? undefined : value}
                    onChange={onChange}
                    accept={accept}
                />

            )}

        </div>

    );
};

export default InputComp;