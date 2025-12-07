import React from "react";
import logo from "./images/cafechi.png";
import bergerImage from "./images/foods/berger.jpg";
import pizzaImage from "./images/foods/pizza.jpg";
import pastaImage from "./images/foods/pasta.jpg";
import saladImage from "./images/foods/salad.jpeg";
import lobiImage from "./images/foods/lobi.png";
import cafeChi1404 from "./images/cafechi1402_qr.png";
import "./App.css";
import Header from "./components/header/header";
import Footer from "./components/footer/footer";
import MenuItem from "./components/MenuItem/MenuItem";
function App() {
  return (
    <div>
      <Header cafeName="café cafechi" logo={logo} />

      <main className="menu-container">
        <MenuItem
          foodName="پیتزا"
          foodPrice={10000}
          foodInfo="گوشت چرخ کرده + سبزیجات"
          foodImg={pizzaImage}
        />
      </main>

      <Footer instagram="cafechi1402" />
    </div>
  );
}

export default App;
