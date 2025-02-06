import ButtonList from "./buttonList/Buttonlist.js";
import Cards from "./card/Cards.js";
import "./page.css";

export default function HomePage() {
  return (
    <div className="container">
      <Cards />
      <h2>Onde me encontrar:</h2>
      <ButtonList />
    </div>
  );
}
