// CONSTRUCTOR
function Product(name, price, image, reviews) {
  this.name = name;
  this.price = price;
  this.image = image;
  this.reviews = reviews;
}

// DUMMY PRODUCTS
let products = [
  new Product(
    "Laptop",
    85000,
    "https://picsum.photos/400/300?random=1",
    ["Fast performance", "Good battery"]
  ),
  new Product(
    "Headphones",
    5000,
    "https://picsum.photos/400/300?random=2",
    ["Awesome sound", "Very comfortable"]
  ),
  new Product(
    "Smart Watch",
    12000,
    "https://picsum.photos/400/300?random=3",
    ["Premium look", "Fitness features"]
  )
];

let container = document.getElementById("productContainer");

// RENDER PRODUCTS
products.forEach((product, index) => {
  let card = document.createElement("div");
  card.className = "card";

  card.innerHTML = `
    <img src="${product.image}" alt="${product.name}">
    <div class="card-content">
      <h3>${product.name}</h3>
      <p class="price">Rs ${product.price}</p>

      <button onclick="toggleReviews(${index})">
        Show Reviews
      </button>

      <div class="reviews" id="reviews-${index}">
        ${product.reviews.map(r => `<p>• ${r}</p>`).join("")}
      </div>
    </div>
  `;

  container.appendChild(card);
});

// TOGGLE REVIEWS
function toggleReviews(index) {
  let box = document.getElementById(`reviews-${index}`);
  box.style.display = box.style.display === "block" ? "none" : "block";
}
