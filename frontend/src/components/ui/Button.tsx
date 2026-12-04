type ButtonProps = {
    text?: string;
    className?: string;
    onClick?: () => void;
    type?: "button" | "submit" | "reset";
};

export default function Button({
    text = "",
    className = "",
    onClick,
    type = "button",
}: ButtonProps) {
    return (
        <button
            type={type}
            onClick={onClick}
            className={`border rounded-lg text-center text-gray-50 hover:cursor-pointer ${className}`}
        >
            {text}
        </button>
    );
}
