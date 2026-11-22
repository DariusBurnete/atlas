export default function Button({text="", className=""}) {
    return (
        <div className={`border rounded-lg text-center text-gray-50 hover:cursor-pointer ${className}`}>
            {text}
        </div>
    )
}