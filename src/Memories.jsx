import { useEffect, useState } from "react";
import classNames from "classnames";
import "./App.css";

function Memories() {
  const [array, setArray] = useState([
    { id: 1, couleur: "rouge" },
    { id: 2, couleur: "bleu" },
    { id: 3, couleur: "vert" },
    { id: 4, couleur: "rose" },
    { id: 5, couleur: "bleu" },
    { id: 6, couleur: "rouge" },
    { id: 7, couleur: "rose" },
    { id: 8, couleur: "vert" }
  ]);

  const [checkCard, setCheckCard] = useState([]);

  const [findCard, setFindCard] = useState([]);

  const win = findCard.length === array.length;

  useEffect(() => {
    if (win) {
      console.log("bravo");
    }
  }, [win]);

  const findColor = (id) => {
    return array.find((item) => {
      return item.id === id;
    }).couleur;
  };

  function returnCard(id) {
    setCheckCard([...checkCard, id]);

    if (checkCard.length >= 1 && findColor(checkCard[0]) === findColor(id)) {
      setFindCard([...findCard, checkCard[0], id]);
      setCheckCard([]);
    }

    if (checkCard.length >= 1 && findColor(checkCard[0]) !== findColor(id)) {
      setTimeout(() => {
        setCheckCard([]);
      }, 1000);
    }
  }
  return (
    <div>
      <h1 className={win ? "win-title" : "title"}>
        {win ? "Bravo, vous avez gagné !!!" : "Jeu n°2 Memories"}
      </h1>
      <div className="memory">
        {array.map((card) => (
          <div
            key={card.id}
            className={classNames(
              "card",
              checkCard.includes(card.id) && "interieur retourne",
              findCard.includes(card.id) && "interieur retourne",
              card.couleur === "rouge" && "rouge",
              card.couleur === "vert" && "vert",
              card.couleur === "bleu" && "bleu",
              card.couleur === "rose" && "rose",
            )}
            onClick={() => returnCard(card.id)}
          >
            {card.couleur}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Memories;
