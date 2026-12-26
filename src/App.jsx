import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Categories from "./sections/Categories";
import OurWork from "./sections/OurWork";
import Contact from "./sections/Contact";
function App() {
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("theme") === "dark"
  );

  function toggleTheme() {
    setDarkMode((previousMode) => !previousMode);
  }

  useEffect(() => {
    const theme = darkMode ? "dark" : "light";

    document.documentElement.setAttribute(
      "data-theme",
      theme
    );

    localStorage.setItem("theme", theme);
  }, [darkMode]);

  return (
    <>
      <Navbar
        darkMode={darkMode}
        toggleTheme={toggleTheme}
      />
      <Hero />
      <About />
      <Categories />
      <OurWork />
      <Contact />
    </>

  );
}

export default App;