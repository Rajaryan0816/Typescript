const container = document.getElementById("productContainer");


//this function help me to get a data form the api and pass it to my next function called as displayProduct to display that data on UI
async function fetchProducts() {
    try {
        const response = await fetch("https://fakestoreapi.com/products");
        const data = await response.json();

        displayProducts(data);
    } catch (error) {
        console.log("Error fetching data:", error);
    }
}


// This function’s help me to take the fetched product data and show it on the webpage as product cards.
function displayProducts(products) {
    products.forEach(product => {
        container.innerHTML += `
            <div class="card">
                <img src="${product.image}" alt="${product.title}">
                <p class="category">${product.category}</p>
                <p class="price">$${product.price}</p>
                <p class="rating">⭐ ${product.rating.rate}</p>
            </div>
        `;
    });
}

fetchProducts();