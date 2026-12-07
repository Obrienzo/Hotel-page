import barcode from "../assets/images/icon-barcode.svg";

function Receipt() {
    return (
        <article className="rounded-2xl bg-neutral-0 p-4 -rotate-2 lg:col-start-1 lg:row-start-1">
            <div className="font-dm-mono text-neutral-600 text-xs flex justify-between items-center py-2">
                <div className="flex flex-col">
                    <span>Receipt</span>
                    <span className="text-neutral-950 font-fraunces text-lg">Your stay</span>
                </div>
                <div className="flex flex-col text-end">
                    <span>N0 Ms-2026</span>
                    <span>0421 - ah</span>
                </div>
            </div>
            <div className="border-t border-b border-dashed border-neutral-400 py-4 flex justify-around items-center text-center text-sm">
                <div className="flex flex-col">
                    <span className="text-neutral-600 uppercase font-dm-mono">check in</span>
                    <span className="text-4xl font-fraunces pt-2 pb-1">25 Apr</span>
                    <span className="text-neutral-600 font-medium">Saturday 15:00</span>
                </div>
                <div className="flex flex-col">
                    <span className="text-neutral-600 uppercase font-dm-mono">check out</span>
                    <span className="text-4xl font-fraunces pt-2 pb-1">29 Apr</span>
                    <span className="text-neutral-600 font-medium">Wednesday 11:00</span>
                </div>
            </div>
            <div className="text-sm *:flex *:justify-between *:items-center *:my-1 border-b py-2.5">
                <div>
                    <span>Room . La Garrigue &times; 4 nights</span>
                    <span className="font-dm-mono">&euro; 620.00</span>
                </div>
                <div>
                    <span>Breakfast &times; 2 guests</span>
                    <span className="font-dm-mono">&euro; 96.00</span>
                </div>
                <div className="text-neutral-600">
                    <span>Tourist tax</span>
                    <span className="font-dm-mono">&euro; 14.00</span>
                </div>
            </div>
            <div className="py-4 flex items-center justify-between">
                <span className="font-dm-mono uppercase text-neutral-600 text-sm">Total Paid</span>
                <span className="font-fraunces text-2xl">&euro; 730.40</span>
            </div>
            <div className="flex justify-between items-center">
                <span className="font-dm-mono uppercase text-neutral-600 text-xs">Paid . Wise . Gbp</span>
                <img src={barcode} alt="barcode" />
            </div>
        </article>
    );
}

export default Receipt;