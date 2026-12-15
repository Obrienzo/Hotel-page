
function HotelCard() {
    return (
        <article 
            className="hotel-card z-10 cursor-pointer bg-terracotta-600 text-neutral-200 p-4 rounded-2xl flex flex-col justify-between rotate-2 relative md:col-start-2 md:row-start-1 md:group-hover:translate-x-3 lg:group-hover:translate-x-12 md:group-hover:rotate-3 lg:group-hover:rotate-6 transition-transform duration-500 ease-in-out"
        >
            <span className="font-dm-mono uppercase text-xs block mt-4">Welcome card</span>
            <div className="text-sm">
                <span className="italic font-fraunces text-lg">A note from your host,</span>
                <h2 className="italic font-fraunces text-4xl mt-1.5 mb-4">Margaux.</h2>
                <p>
                    We're so glad you're coming. The shutters will be open, the lemonade cold, and the cat - Poivre - pretending not to notice you.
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