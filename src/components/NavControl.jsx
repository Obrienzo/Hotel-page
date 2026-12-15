import maisonSoleil from "../assets/images/logo.svg";
import hamburger from "../assets/images/icon-menu.svg";
import closeMenu from "../assets/images/icon-close.svg";

function NavigationControls() {
    return (
        <div className="flex justify-between items-center p-4 lg:p-0 lg:m-4 lg:pb-4 lg:border-b lg:border-b-neutral-300">
            <a href="/index.html">
                <img src={maisonSoleil} alt="Maison Soleil" />
            </a>

            <button type="button" className="border border-neutral-400 p-2 rounded-lg cursor-pointer hover:bg-neutral-400 lg:hidden">
                <img src={hamburger} alt="Open menu icon" />
            </button>
        </div>
    );
}


export default NavigationControls;