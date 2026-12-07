import Header from "./Header";
import Content from "./Content";

function App() {
  return (
    <div className="min-h-screen font-dm-sans bg-neutral-100 lg:h-dvh lg:overflow-hidden lg:flex lg:gap-4">
      <Header />
      <Content />
    </div>
  );
}

export default App;
