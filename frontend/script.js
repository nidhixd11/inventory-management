// Load all items from backend
function loadItems() {
    fetch("http://localhost:5000/items")
        .then(res => res.json())
        .then(data => {
            let table = document.getElementById("itemsTableBody");
            table.innerHTML = "";

            data.forEach(item => {
                table.innerHTML += `
                    <tr>
                        <td>${item.id}</td>
                        <td>${item.name}</td>
                        <td>${item.sku}</td>
                        <td>${item.quantity}</td>
                        <td>${item.price}</td>
                        <td>${item.category}</td>
                    </tr>
                `;
            });
        });
}

// Add new item
function addItem() {
    let item = {
        name: document.getElementById("name").value,
        sku: document.getElementById("sku").value,
        quantity: document.getElementById("quantity").value,
        price: document.getElementById("price").value,
        category: document.getElementById("category").value
    };

    fetch("http://localhost:5000/items", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(item)
    })
    .then(res => res.json())
    .then(result => {
        alert("Item added!");
        loadItems(); 
    });
}

// Load items when page opens
loadItems();
