
const foods = [
    {
        name: "Cheese Burger",
        price: 80,
        category: "Snacks",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500"
    },
    {
        name: "Pizza",
        price: 120,
        category: "Snacks",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500"
    },
    {
        name: "Cold Coffee",
        price: 60,
        category: "Drinks",
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500"
    },
    {
        name: "French Fries",
        price: 50,
        category: "Snacks",
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500"
    },
    {
        name: "Veg Thali",
        price: 100,
        category: "Meals",
        image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500"
    },
    {
        name: "Fresh Juice",
        price: 40,
        category: "Drinks",
        image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500"
    },
    {
        name: "Sandwich",
        price: 70,
        category: "Snacks",
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500"
    },
    {
        name: "Cold Drink",
        price: 35,
        category: "Drinks",
        image: "https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=500"
    }
];

let cart = [];

// DISPLAY FOOD

function displayFoods(items) {

    const container = document.getElementById("food-container");

    if (items.length === 0) {
        container.innerHTML = "<p>No food items found!</p>";
        return;
    }

    container.innerHTML = items.map(food => `
        <div class="food-card">
            <img src="${food.image}" alt="${food.name}"
                 onerror="this.src='https://placehold.co/400x250?text=Food'">
            <h3>${food.name}</h3>
            <p>₹${food.price}</p>
            <button onclick="addToCart('${food.name}')">
                Add to Cart +
            </button>
        </div>
    `).join("");
}

// ADD TO CART

function addToCart(name) {

    const existing = cart.find(item => item.name === name);

    if (existing) {
        existing.quantity++;
    } else {
        const food = foods.find(item => item.name === name);

        cart.push({
            ...food,
            quantity: 1
        });
    }

    updateCart();
}

// UPDATE LIVE BILL

function updateCart() {

    const count = cart.reduce((sum, item) =>
        sum + item.quantity, 0);

    document.getElementById("cart-count").innerText = count;

    const billItems = document.getElementById("bill-items");

    if (cart.length === 0) {

        billItems.innerHTML =
            '<p class="empty-cart">No items added yet!</p>';

    } else {

        billItems.innerHTML = cart.map((item, index) => `
            <div class="bill-item">
                <div>
                    <strong>${item.name}</strong><br>
                    <small>₹${item.price} × ${item.quantity}</small>
                </div>

                <div>
                    <strong>₹${item.price * item.quantity}</strong>
                    <br>
                    <button onclick="changeQuantity(${index}, -1)">−</button>
                    ${item.quantity}
                    <button onclick="changeQuantity(${index}, 1)">+</button>
                </div>
            </div>
        `).join("");
    }

    const subtotal = cart.reduce((sum, item) =>
        sum + item.price * item.quantity, 0);

    const gst = Math.round(subtotal * 0.05);

    const grandTotal = subtotal + gst;

    document.getElementById("bill-subtotal").innerText = subtotal;
    document.getElementById("bill-gst").innerText = gst;
    document.getElementById("bill-total").innerText = grandTotal;

    updateModal();
}

// CHANGE QUANTITY

function changeQuantity(index, amount) {

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    updateCart();
}

// SEARCH FOOD

function searchFood() {

    const value = document.getElementById("search")
        .value.toLowerCase();

    const filtered = foods.filter(food =>
        food.name.toLowerCase().includes(value)
    );

    displayFoods(filtered);
}

// FILTER FOOD

function filterFood(category) {

    document.getElementById("search").value = "";

    const filtered = category === "All"
        ? foods
        : foods.filter(food => food.category === category);

    displayFoods(filtered);
}

// CART MODAL

function showCart() {

    document.getElementById("cart-modal").style.display = "flex";

    updateModal();
}

function closeCart() {

    document.getElementById("cart-modal").style.display = "none";
}

function updateModal() {

    const modalItems = document.getElementById("cart-modal-items");

    modalItems.innerHTML = cart.length === 0
        ? "<p>Your cart is empty!</p>"
        : cart.map((item, index) => `
            <div class="bill-item">
                <div>
                    <strong>${item.name}</strong><br>
                    <small>₹${item.price} × ${item.quantity}</small>
                </div>
                <div>
                    <strong>₹${item.price * item.quantity}</strong><br>
                    <button onclick="changeQuantity(${index}, -1)">−</button>
                    ${item.quantity}
                    <button onclick="changeQuantity(${index}, 1)">+</button>
                </div>
            </div>
        `).join("");

    const subtotal = cart.reduce((sum, item) =>
        sum + item.price * item.quantity, 0);

    const gst = Math.round(subtotal * 0.05);

    document.getElementById("modal-total").innerText = subtotal + gst;
}

// PLACE ORDER

function placeOrder() {

    if (cart.length === 0) {
        alert("Please add some food items first!");
        return;
    }

    const subtotal = cart.reduce((sum, item) =>
        sum + item.price * item.quantity, 0);

    const gst = Math.round(subtotal * 0.05);

    const total = subtotal + gst;

    alert(
        "🎉 Order Placed Successfully!\n\n" +
        "Total Amount: ₹" + total +
        "\nThank you for choosing Campus Bites!"
    );

    cart = [];

    updateCart();

    closeCart();
}

// INITIALIZE WEBSITE

displayFoods(foods);
updateCart();
