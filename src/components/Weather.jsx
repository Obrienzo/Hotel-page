

function WeatherCard({ temp, location, descr }) {
    return (
        <article className="bg-sun-300 p-4 mb-4 rounded-2xl flex flex-col gap-1.5 text-xs text-neutral-600">
            <span className="uppercase text-sm font-dm-mono">{location}</span>
            <span className="text-3xl font-fraunces text-neutral-900">{temp}</span>
            <span className="text-neutral-800">{descr}</span>
        </article>
    );
}

export default WeatherCard;