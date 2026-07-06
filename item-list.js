const items = [
    {
        id: 1,
        name: "Mouse",
        category: "IT",
        inventory: 200,
        price: 240,
    },
    {
        id: 2,
        name: "Keyboard",
        category: "IT",
        inventory: 150,
        price: 490,
    },
    {
        id: 3,
        name: "Monitor",
        category: "IT",
        inventory: 75,
        price: 3200,
    },
    {
        id: 4,
        name: "USB Cable",
        category: "IT",
        inventory: 350,
        price: 120,
    },
    {
        id: 5,
        name: "Notebook",
        category: "Stationery",
        inventory: 500,
        price: 55,
    },
    {
        id: 6,
        name: "Pen",
        category: "Stationery",
        inventory: 900,
        price: 15,
    },
    {
        id: 7,
        name: "Desk Lamp",
        category: "Home",
        inventory: 120,
        price: 750,
    },
    {
        id: 8,
        name: "Water Bottle",
        category: "Lifestyle",
        inventory: 260,
        price: 210,
    },
    {
        id: 9,
        name: "Backpack",
        category: "Lifestyle",
        inventory: 95,
        price: 980,
    },
    {
        id: 10,
        name: "Phone Stand",
        category: "IT",
        inventory: 180,
        price: 160,
    },
    {
        id: 11,
        name: "Headphones",
        category: "IT",
        inventory: 130,
        price: 1450,
    },
];

const dropdown = document.getElementById("item-list")
const itemId = document.getElementById("item-id")
const itemName = document.getElementById("item-name")
const itemCategory = document.getElementById("item-category")
const itemInventory = document.getElementById("item-inventory")
const itemPrice = document.getElementById("item-price")

let optionsHTML = "<option></option>"

items.forEach((item) => {
    optionsHTML += (`<option>${item.name}</option>`)
})

dropdown.innerHTML = optionsHTML


function displayItemDetails(value) {
    console.log(value)

    if (value.length > 0) {
        const item = items.find((index) => {
            return index.name === value
        })
        itemId.innerHTML = item.id
        itemName.innerHTML = item.name
        itemCategory.innerHTML = item.category
        itemInventory.innerHTML = item.inventory
        itemPrice.innerHTML = item.price
    }
    else {
        itemId.innerHTML = ""
        itemName.innerHTML = ""
        itemCategory.innerHTML = ""
        itemInventory.innerHTML = ""
        itemPrice.innerHTML = ""
    }
}
