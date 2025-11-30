// Destination Data
const destinations = [
  { name: "Bali, Indonesia", img: "https://source.unsplash.com/600x400/?bali" },
  { name: "Paris, France", img: "https://source.unsplash.com/600x400/?paris" },
  { name: "Tokyo, Japan", img: "https://source.unsplash.com/600x400/?tokyo" },
  { name: "New York, USA", img: "https://source.unsplash.com/600x400/?newyork" },
  { name: "Swiss Alps", img: "https://source.unsplash.com/600x400/?mountains" }
];

// Render Destinations
if (document.getElementById("dest-grid")) {
  const grid = document.getElementById("dest-grid");

  destinations.forEach(d => {
    grid.innerHTML += `
      <div class="destination-card">
        <img src="${d.img}" />
        <h3>${d.name}</h3>
      </div>
    `;
  });
}

// Contact form message
if (document.getElementById("contactForm")) {
  document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();
    document.getElementById("msg").innerText = "Message Sent Successfully!";
  });
}
