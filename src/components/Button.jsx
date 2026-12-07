

function Button({ tag, secondary }) {
    return (
        <button type="button" className={`${secondary ? "bg-neutral-950 text-neutral-100" : ""} font-dm-sans font-semibold border border-neutral-400 py-1.5 px-4 rounded-4xl text-sm cursor-pointer`}>
            {tag}
        </button>
    );
}

export default Button;