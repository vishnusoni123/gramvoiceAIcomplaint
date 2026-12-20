function Button({
    children,
    onClick,
    type = "button",
    variant = "primary",
    className = "",
}) {

    const base =
        "inline-flex items-center justify-center gap-2 min-w-[130px] h-11 px-6 rounded-xl font-semibold transition-all duration-300 shadow-md hover:shadow-xl hover:-translate-y-0.5";

    const variants = {

        primary:
            "bg-blue-600 text-white hover:bg-blue-700",

        secondary:
            "bg-gray-200",

        danger:
            "bg-red-600 text-white hover:bg-red-700",

        success:
            "bg-green-600 text-white hover:bg-green-700",

    };

    return (

        <button
            type={type}
            onClick={onClick}
            className={`${base} ${variants[variant]} ${className}`}
        >

            {children}

        </button>

    );

}

export default Button;