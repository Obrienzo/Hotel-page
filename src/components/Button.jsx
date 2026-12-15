

function Button({ tag, secondary }) {
    return (
        <button type="button" className={`${secondary ? "bg-neutral-900 border-neutral-900 text-neutral-100 hover:bg-neutral-700 hover:border-neutral-700" : "hover:bg-neutral-200"} font-dm-sans font-semibold border border-neutral-400 py-1.5 px-4 rounded-4xl text-sm cursor-pointer focus:outline-2 focus:outline-terracotta-600 focus:outline-offset-2`}>
            {tag}
        </button>
    );
}

export default Button;