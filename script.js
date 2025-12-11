
const gifts = [
  { title: "Ensemble Little Cuttie", price: 3.5 },
  { title: "Combinaison rose Noukies 1 m", price: 10.0 },
  { title: "Tour de parc, couverture et matelas Trixies", price: 40.0 },
  { title: "Couverture personnalisée (Cré’Abby)", price: 55.0 },
  { title: "Ensemble rose et blanc cache-cœur (C&A)", price: 13.0 },
  { title: "Chaussettes rose – 5 paires (15/17)", price: 4.0 },
  { title: "Ensemble petit chat + bonnet (1 m)", price: 12.0 },
  { title: "Gigoteuse Noukies grise 0-6 m", price: 10.0 },
  { title: "4 pyjamas Noukies rose (1 m)", price: 12.0 },
  { title: "Table à langer LIVARNO home", price: 69.99 },
  { title: "Chambre Bopita – Participation libre", price: null, contribution: true },
  { title: "Parc en bois Tommy anthracite", price: 40.0 },
  { title: "Pyjama Kiabi 3M gris", price: 10.0 },
  { title: "Pyjama Kiabi 1M blanc", price: 10.0 },
  { title: "Pyjama Kiabi petit cœur", price: 10.0 },
  { title: "Gigoteuse coton TOG 2", price: 15.0 },
  { title: "Poire nasale HAAKAA silicone", price: 11.99 },
  { title: "Lit de voyage Kinderkraft Joy 2 ACC", price: 96.62 },
  { title: "Chaise haute IKEA Antilop", price: 19.99 },
  { title: "Piscine à balles KiddyMoon", price: 74.9 },
  { title: "Séance bain thérapeutique bébé", price: 100.0 },
  { title: "Participation pour livre photo", price: null, contribution: true },
  { title: "Relax and Play Chicco (occasion)", price: 35.0 },
  { title: "Sac à langer Beaba gris (occasion)", price: 25.0 },
  { title: "Cododo Neste Up Kinderkraft (occasion)", price: 35.0 },
];

const container = document.getElementById('gift-list');

gifts.forEach(g => {
  const div = document.createElement('div');
  div.className = 'gift';
  let price = g.price === null ? "Participation libre" : g.price + " €";
  div.innerHTML = `<strong>${g.title}</strong><br><span class='price'>${price}</span>`;
  container.appendChild(div);
});
