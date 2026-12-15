import NavigationControls from "./components/NavControl";
import NavigationLink from "./components/NavLink";
import WeatherCard from "./components/Weather";
import bedIcon from "./assets/images/icon-bed.svg";
import houseIcon from "./assets/images/icon-house.svg";
import locationIcon from "./assets/images/icon-pin.svg";
import breakfastIcon from "./assets/images/icon-breakfast-outline.svg";
import messageIcon from "./assets/images/icon-mail.svg";

function Header() {
    const pageLinks = [
        {
            title: "Your stay",
            icon: bedIcon
        },
        {
            title: "The house",
            icon: houseIcon
        },
        {
            title: "Around town",
            icon: locationIcon
        },
        {
            title: "Breakfast",
            icon: breakfastIcon
        },
        {
            title: "Messages",
            icon: messageIcon
        }
    ]

    return (
        <header className="border-b border-b-neutral-400 lg:border-r lg:border-r-neutral-400 lg:h-dvh lg:overflow-hidden lg:flex lg:flex-col lg:shrink-0 lg:max-w-64 w-full">
            <NavigationControls />
            <div className="hidden lg:m-4 lg:mt-0 lg:flex lg:min-h-0 lg:flex-1 lg:flex-col">
                <nav>
                    <ul className="flex flex-col gap-1">
                        {pageLinks.map(link => (
                            <NavigationLink
                                icon={link.icon}
                                link={link.title}
                                isactive={link.title === "Your stay"}
                            />
                        ))}
                    </ul>
                </nav>
                <div className="mt-auto">
                    <WeatherCard
                        temp="27"
                        location="Today in Cassis"
                        descr="Sunny . light breeze"
                    />
                </div>
                <div className="pt-4 border-t border-t-neutral-400 border-dashed font-dm-mono uppercase text-xs text-neutral-600 flex flex-col gap-2.5">
                    <span>EST. 1987</span>
                    <span>maison soleil . 12 rue des oliviers . cassis</span>
                    <span>&copy; 2026 maison soleil</span>
                </div>
            </div>
        </header>
    );
}


export default Header;