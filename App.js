import React, { useState } from "react";
import "./App.css";

const initialBars = [
  {
    name: "Le Perchoir",
    location: "Paris 11e",
    theme: "Rooftop",
    drinks: "Cocktails originaux",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
  },
  {
    name: "La Mano",
    location: "Paris 9e",
    theme: "Club latino",
    drinks: "Mojitos XXL",
    image: "https://images.unsplash.com/photo-1564758866819-86a1a20c5a4e",
  },
  {
    name: "Rosa Bonheur",
    location: "Buttes-Chaumont",
    theme: "Guinguette",
    drinks: "Bières, vins, tapas",
    image: "https://images.unsplash.com/photo-1498654896293-37aacf113fd9",
  },
  {
    name: "Little Red Door",
    location: "Marais",
    theme: "Speakeasy",
    drinks: "Cocktails signatures",
    image: "https://images.unsplash.com/photo-1514369118554-e20d93546b30",
  },
  {
    name: "Ground Control",
    location: "Paris 12e",
    theme: "Bar XXL",
    drinks: "Bières artisanales",
    image: "https://images.unsplash.com/photo-1552566626-52f8b828add9",
  },
];

export default function App() {
  const [bars, setBars] = useState(initialBars);
  const [filter, setFilter] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);
  const [password, setPassword] = useState("");

  const filteredBars = bars.filter(
    (bar) =>
      bar.theme.toLowerCase().includes(filter.toLowerCase()) ||
      bar.drinks.toLowerCase().includes(filter.toLowerCase()) ||
      bar.name.toLowerCase().includes(filter.toLowerCase())
  );

  const handleLogin = () => {
    if (password === "tchin2025") setIsAdmin(true);
    else alert("Mot de passe incorrect");
  };

  const addBar = () => {
    const name = prompt("Nom du bar :");
    const location = prompt("Adresse/arrondissement :");
    const theme = prompt("Ambiance/thème :");
    const drinks = prompt("Boissons phares :");
    const image = prompt("URL d'une image :");
    if (name && location) {
      setBars([...bars, { name, location, theme, drinks, image }]);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold text-center">🍸 T'CHIN - Les Bars de Paris</h1>

      {!isAdmin ? (
        <div className="flex justify-center space-x-2">
          <input
            type="password"
            placeholder="Mot de passe admin"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border p-2 rounded"
          />
          <button onClick={handleLogin} className="bg-blue-500 text-white px-4 py-2 rounded">Connexion</button>
        </div>
      ) : (
        <div className="flex justify-center">
          <button onClick={addBar} className="bg-green-500 text-white px-4 py-2 rounded">+ Ajouter un bar</button>
        </div>
      )}

      <div className="flex justify-center">
        <input
          type="text"
          placeholder="🔍 Rechercher par nom, ambiance, boisson..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="w-1/2 border p-2 rounded"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredBars.map((bar, idx) => (
          <div key={idx} className="shadow-xl rounded-2xl border">
            <img src={bar.image} alt={bar.name} className="rounded-t-2xl h-48 w-full object-cover" />
            <div className="p-4 space-y-2">
              <h2 className="text-xl font-bold">{bar.name}</h2>
              <p className="text-gray-600">📍 {bar.location}</p>

              <p>🎶 {bar.theme}</p>

              <p>🍹 {bar.drinks}</p>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}
