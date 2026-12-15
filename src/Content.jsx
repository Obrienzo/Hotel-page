import Banner from "./components/Banner";
import HotelCard from "./components/HotelCard";
import Receipt from "./components/Receipt";
import HotelServices from "./components/Services";
import keyIcon from "./assets/images/icon-key.svg";
import wifiIcon from "./assets/images/icon-wifi.svg";
import breakfastIcon from "./assets/images/icon-breakfast.svg";

function Content() {
  return (
    <main className="p-4 lg:min-h-0 lg:min-w-0 lg:grow lg:overflow-y-auto">
      <Banner />
      <section className="cards-wrapper relative max-w-3xl w-full mx-auto">
        <div className="group grid grid-cols-1 auto-rows-fr md:grid-cols-2 gap-6 md:gap-1.5 my-14">
          <HotelCard />
          <Receipt />
        </div>
        <div className="hover hidden md:block absolute -bottom-8 left-1/2 -translate-x-1/2">
          <span className="uppercase font-dm-mono text-neutral-600 text-xs">hover to fan</span>
        </div>
      </section>
      <ul className="mt-8 mx-auto grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
        <li>
          <HotelServices
            icon={keyIcon}
            name="arrival"
            index="01"
            title="Check-in from 15:00"
            subTitle="Sat, 25 April"
            color="text-terracotta-700"
            background="bg-terracotta-700"
          >
            <p>
              Ring the brass bell by the blue door. If we're at the market, the
              key is in the terracotta pot by the olive tree.
            </p>
          </HotelServices>
        </li>
        <li>
          <HotelServices
            icon={wifiIcon}
            name="wifi"
            index="02"
            title="Le Soleil . Guest"
            subTitle="Password below"
            color="text-blue-500"
            background="bg-blue-500"
          >
            <div className="*:bg-neutral-100 grid grid-cols-1 auto-rows-fr *:p-2 *:text-xs *:flex *:justify-between *:items-center *:rounded-lg gap-1.5">
              <div>
                <span className="text-neutral-600 uppercase">Network</span>
                <span>Le Soleil . Guest</span>
              </div>
              <div>
                <span className="text-neutral-600 uppercase">Password</span>
                <div className="flex items-center gap-1.5">
                  <span>soleil-2026</span>
                  <button type="button" className="font-dm-mono uppercase text-neutral-500 border border-neutral-400 px-2.5 py-0.5 rounded-xl cursor-pointer hover:bg-neutral-400 focus:outline-1 focus:outline-terracotta-600 focus:outline-offset-1">copy</button>
                </div>
              </div>
            </div>
          </HotelServices>
        </li>
        <li>
          <HotelServices
            icon={breakfastIcon}
            name="breakfast"
            index="03"
            title="Served 8 - 10:30"
            subTitle="On the terrace"
            color="text-rose-500"
            background="bg-rose-500"
          >
            <p>
              Fresh figs, Marseille honey, pain au levain, and espresso.
              Gluten-free option? Leave a note the night before.
            </p>
          </HotelServices>
        </li>
      </ul>
    </main>
  );
}

export default Content;
