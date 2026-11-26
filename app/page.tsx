import Header from "./components/Header";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import Counter from "./components/Counter";
import Visit from "./components/Visit";
import Footer from "./components/Footer";

import CategoryShowcase from "./components/CategoryShowcase";
export default function HomePage() {
  return (
    <>
      <div className="hero-shell on-dark">
        <Header />
        <Hero />
      
      </div>
      <div className="scallop" aria-hidden="true" />
      <main>
       
      
      </main>
   {/* داخل <main>، بعد از <Categories /> */}

<CategoryShowcase
  eyebrow="Pastry"
  title="Your move."
  description={[
    "Berry danishes and cinnamon swirls, baked fresh every morning in our kitchen.",
    "Pick your favourite, or take one of each. Nobody is keeping score.",
  ]}
  ctaLabel="See pastry"
  ctaHref="/menu#pastry"
  image="/images/PastryShowcase.png"
  imageAlt="Berry danishes and cinnamon swirls arranged like a game of tic-tac-toe"
  imageWidth={947}
  imageHeight={891}
  mediaFr={1 / 1.3}   // هم‌راستا شدن خط جداکننده با Roseto
  mediaMaxWidth={520}
  mediaMaxHeight={680}
/>

<CategoryShowcase
  reverse
  mediaFr={1.3}
  titleSize="lg"
  title="Roseto"
  description={[
    "Inspired by nature, crafted with intention. At Roseto, we turn the finest seasonal ingredients into dishes that tell a story.",
    "More than a meal, Roseto is a culinary journey where every detail is designed to awaken your senses.",
  ]}
  tagline={["Good food", "Brighter moments"]}
  image="/images/shakshuka.png"
  imageAlt="Shakshuka and its ingredients"
  imageWidth={752}
  imageHeight={901}
  mediaMaxHeight={760}
/>
  <Categories />
        <Counter />
       
       
        <Visit />
      <Footer />
    </>
  );
}
