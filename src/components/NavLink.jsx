

function NavigationLink ({ link, icon, isactive = false }) {
    return (
        <a href="#" className={`${isactive ? "bg-neutral-0 text-neutral-900 font-medium" : "bg-transparent text-neutral-700 font-normal"} flex items-center gap-3 py-2 px-3 relative rounded-lg hover:bg-neutral-0 hover:font-medium`}>
            <img src={icon} alt=""/>
            <span>{link}</span>
            {isactive ? <span className="ml-auto text-xs text-neutral-100 grid place-content-center bg-terracotta-600 rounded-2xl w-5 h-5">1</span> : ""}
        </a>
    );
}

export default NavigationLink;