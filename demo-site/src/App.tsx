import Footer from "./components/Footer";
import Header from "./components/Header";
import Newsletter from "./components/Newsletter";
import Products from "./components/Products";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <section className="hero">
          <img src="/hero.svg" width="640" height="240" alt="Steaming cup of coffee" />
          <h1>Coffee roasted this week</h1>
        </section>
        <Products />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
