import { useState } from "react";
import Header from "./components/Header";
import { RecentsPage, FavoritesPage, NearbyPage } from "./pages";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";

const pages = [RecentsPage, FavoritesPage, NearbyPage];

const App = () => {
  const [value, setValue] = useState(0);

  const Page = pages[value];

  return (
    <div className="flex flex-col h-screen">
      <Header />
      <main className="flex flex-1">
        <Sidebar value={value} setValue={setValue} />
        <section className="p-2">
          <Page />
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default App;
