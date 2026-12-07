import Button from "./Button";

function Banner() {
    return (
        <section className="flex flex-col md:flex-row md:justify-between md:items-center gap-3.5 mb-6">
            <div>
                <span className="uppercase font-dm-mono text-neutral-600 text-sm">Booking . confirmed</span>
                <h1 className="font-fraunces text-4xl text-neutral-900">Bienvenue, <span className="text-terracotta-600 italic">Lucia.</span></h1>
            </div>
            <div className="flex gap-2.5">
                <Button
                    tag="Print receipt"
                />
                <Button 
                    tag="Add to calendar"
                    secondary={true}
                />
            </div>
        </section>
    );
}

export default Banner;