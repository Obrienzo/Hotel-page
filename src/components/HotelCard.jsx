import sunIcon from "../assets/images/illustration-sun.svg"

function HotelCard() {
    return (
        <article 
            className="hotel-card bg-terracotta-600 text-neutral-200 p-4 rounded-2xl flex flex-col justify-between rotate-2 relative lg:col-start-2 lg:row-start-1"
        >
            <span className="font-dm-mono uppercase text-xs block mt-4">Welcome card</span>
            <div className="text-sm">
                <span className="italic font-fraunces text-lg">A note from your host,</span>
                <h2 className="italic font-fraunces text-4xl mt-1.5 mb-4">Margaux.</h2>
                <p>
                    We're glad you're coming. The shutters will be open, the lemonade cold, and the cat - Poivre - pretending not to notice you.
                </p>
            </div>
            <div className="flex flex-col">
                <span className="font-dm-mono uppercase text-xs">Room</span>
                <span className="font-fraunces text-lg">La Garrigue</span>
            </div>
        </article>
    );
}

export default HotelCard;