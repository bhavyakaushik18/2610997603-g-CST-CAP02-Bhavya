var sampleNumber = 2000;
var sampleString = "Store";
var sampleBoolean = false;
var couponCode = null;
var uninitializedValue;
var storeInfo = { name: "City Mart", currency: "INR" };
var discountSlabs = [0, 10, 20];

console.log(
    typeof sampleNumber,
    typeof sampleString,
    typeof sampleBoolean,
    couponCode,
    typeof uninitializedValue,
    typeof storeInfo,
    Array.isArray(discountSlabs)
);


var customerName = prompt("Enter customer name:");
var purchaseAmount = Number(prompt("Enter purchase amount:"));
var isPremiumMember = confirm("Is the customer a premium member?");
var membershipStatus = isPremiumMember ? "Premium" : "Regular";
var discountAmount = 0;
var finalPayableAmount = purchaseAmount;


var isEligible = purchaseAmount >= 2000;
var isPremiumAndEligible = isPremiumMember && isEligible;


var discountRate = isEligible ? (isPremiumMember ? 0.20 : 0.10) : 0;


discountAmount = purchaseAmount * discountRate;
finalPayableAmount -= discountAmount;

alert(
    "Customer: " + customerName +
    "\nPurchase Amount: ₹" + purchaseAmount +
    "\nMembership: " + membershipStatus +
    "\nEligible (>= ₹2000): " + isEligible +
    "\nPremium & Eligible: " + isPremiumAndEligible +
    "\nDiscount Received: ₹" + discountAmount +
    "\nFinal Payable Amount: ₹" + finalPayableAmount
);