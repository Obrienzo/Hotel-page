
function HotelServices({ icon, name, index, title, subTitle, color, background, children }) {
    return (
        <article className="bg-neutral-0 h-full rounded-xl border border-neutral-400 p-3">
            <div className={`${color} font-medium flex items-center justify-between mb-2.5`}>
                <div className="flex items-center gap-1.5">
                    <div className={`w-8 h-8 ${background} rounded-lg flex justify-center items-center`}>
                        <img src={icon} alt="" />
                    </div>
                    <span className="font-dm-mono uppercase text-xs">{name}</span>
                </div>
                <span className="font-fraunces font-medium text-2xl">{index}</span>
            </div>
            <h3 className="font-fraunces text-xl">{title}</h3>
            <span className="text-xs text-neutral-600">{subTitle}</span>
            <div className="mt-2.5 text-sm text-neutral-800">
                {children}
            </div>
        </article>
    );
}


export default HotelServices;