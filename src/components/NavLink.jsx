

function NavigationLink ({ link, icon, isactive = false }) {
    return (
        <a href="#" className={`${isactive ? "bg-neutral-0 text-neutral-900" : "bg-transparent text-neutral-700 font-normal"} flex items-center gap-3 py-1.5 px-2.5 relative rounded-lg transition-colors hover:bg-neutral-0 focus:bg-neutral-0 hover:text-neutral-900 focus:text-neutral-900 focus:outline-1 focus:outline-offset-1 focus:outline-terracotta-600`}>
            <span
                aria-hidden="true"
                className="w-5 h-5 shrink-0 bg-current"
                style={{
                    maskImage: `url("${icon}")`,
                    maskPosition: "center",
                    maskRepeat: "no-repeat",
                    maskSize: "contain",
                    WebkitMaskImage: `url("${icon}")`,
                    WebkitMaskPosition: "center",
                    WebkitMaskRepeat: "no-repeat",
                    WebkitMaskSize: "contain",
                }}
            />
            <span>{link}</span>
            {isactive ? <span className="ml-auto text-xs text-neutral-100 grid place-content-center bg-terracotta-600 rounded-2xl w-5 h-5">1</span> : ""}
        </a>
    );
}

export default NavigationLink;