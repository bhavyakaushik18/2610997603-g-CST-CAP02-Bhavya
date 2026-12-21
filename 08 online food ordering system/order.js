// Task 1: Array of food item objects
var menu = [
    { id: 1, name: "Margherita Pizza", price: 320, available: true },
    { id: 2, name: "Veg Burger", price: 140, available: true },
    { id: 3, name: "French Fries", price: 110, available: true },
    { id: 4, name: "Pasta Alfredo", price: 280, available: false },
    { id: 5, name: "Cold Coffee", price: 150, available: true }
];

// Task 2: JavaScript data types demonstration
var sampleNumber = 500;
var sampleString = "Spice Hub";
var sampleBoolean = true;
var promoCode = null;
var pendingNote;
var restaurantInfo = { name: "Spice Hub", city: "Delhi" };
var taxRates = [0, 5, 18];

console.log(
    "Data types:",
    typeof sampleNumber,
    typeof sampleString,
    typeof sampleBoolean,
    promoCode,
    typeof pendingNote,
    typeof restaurantInfo,
    Array.isArray(taxRates)
);

// Task 5: find() food item by Item ID
var selectedItemId = Number(prompt("Enter Item ID to order (1-5):"));
var selectedItem = menu.find(function (item) {
    return item.id === selectedItemId;
});
console.log("Selected item (find):", selectedItem);

// Task 6: map() names of all available food items
var availableItemNames = menu
    .filter(function (item) {
        return item.available;
    })
    .map(function (item) {
        return item.name;
    });
console.log("Available food items (map):", availableItemNames);

// Task 7: filter() items priced below ₹200
var budgetItems = menu.filter(function (item) {
    return item.price < 200;
});
console.log("Items below ₹200 (filter):", budgetItems);

// Task 8: forEach() name and price of each available food item
console.log("Available items name and price (forEach):");
menu.forEach(function (item) {
    if (item.available) {
        console.log(item.name + " - ₹" + item.price);
    }
});

// Task 9: reduce() total value of all food items in the menu
var totalMenuValue = menu.reduce(function (sum, item) {
    return sum + item.price;
}, 0);
console.log("Total value of all menu items (reduce):", totalMenuValue);

// Tasks 3 & 4: Customer inputs
var customerName = prompt("Enter customer name:");
var quantity = Number(prompt("Enter quantity:"));
var isRegisteredMember = confirm("Are you a registered member of the restaurant?");

// Task 10: Arithmetic and assignment operators for total order amount
var itemPrice = selectedItem ? selectedItem.price : 0;
var totalAmount = 0;
totalAmount += itemPrice * quantity;

// Task 11: Comparison and logical operators
var isOrderEligible = totalAmount >= 500;
var isMemberAndEligible = isRegisteredMember && isOrderEligible;

// Task 12: Conditional (ternary) operator for discount
var discountRate = isOrderEligible
    ? (isRegisteredMember ? 0.15 : 0.05)
    : 0;

var discountAmount = totalAmount * discountRate;
var finalPayableAmount = totalAmount;
finalPayableAmount -= discountAmount;

console.log("Eligible (>= ₹500):", isOrderEligible);
console.log("Registered member & eligible:", isMemberAndEligible);

// Task 13: Final billing summary via alert()
alert(
    "Order Summary\n" +
    "Customer Name: " + customerName + "\n" +
    "Food Item: " + (selectedItem ? selectedItem.name : "Not Found") + "\n" +
    "Quantity: " + quantity + "\n" +
    "Total Amount: ₹" + totalAmount + "\n" +
    "Discount Received: ₹" + discountAmount + "\n" +
    "Final Payable Amount: ₹" + finalPayableAmount
);