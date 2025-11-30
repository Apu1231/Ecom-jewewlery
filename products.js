window.addEventListener("DOMContentLoaded", () => {

  // Read product ID from URL
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");

  // Load JSON file
  fetch("productsDta.json")
    .then(res => res.json())
    .then(data => {

      const product = data[id];

      if (!product) {
        console.error("Product not found");
        return;
      }

      // Insert product data into HTML
      document.getElementById("product-image").src = product.image;
      document.getElementById("product-name").innerText = product.name;
      document.getElementById("product-price").innerText = product.price;
      document.getElementById("product-description").innerText = product.description;
    });

});

// 


