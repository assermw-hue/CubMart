const productCatalog = [
    { name: "Wireless Headphones", price: 450, category: "electronics", stock: 8 },
    { name: "Smart Watch", price: 950, category: "electronics", stock: 5 },
    { name: "Portable Speaker", price: 380, category: "electronics", stock: 10 },
    { name: "Denim Jacket", price: 600, category: "fashion", stock: 7 },
    { name: "Sneakers", price: 520, category: "fashion", stock: 9 },
    { name: "Leather Backpack", price: 750, category: "fashion", stock: 6 },
    { name: "Mug Set", price: 220, category: "home", stock: 12 },
    { name: "Throw Blanket", price: 340, category: "home", stock: 11 },
    { name: "Candle Trio", price: 180, category: "home", stock: 14 }
];

const promoCodes = [
    { code: "SAVE10", discountAmount: 10 },
    { code: "WELCOME5", discountAmount: 5 }
];

function calculateSubtotal(cartItems) {
    let subtotal = 0;
    for (let i = 0; i < cartItems.length; i++) {
        subtotal += cartItems[i].price * cartItems[i].quantity;
    }
    return subtotal;
}

function getDiscountRate(subtotal) {
    if (subtotal > 1000) return 0.15;
    if (subtotal > 600) return 0.10;
    if (subtotal > 300) return 0.05;
    return 0;
}

function applyPromoCode(subtotal, code, promoList) {
    if (!code) return subtotal;

    let promo = promoList.find(item => item.code.toLowerCase() === code.toLowerCase());
    if (!promo) return subtotal;

    return Math.max(0, subtotal - promo.discountAmount);
}

function calculateTax(subtotal) {
    return subtotal * 0.14;
}

function findProductByName(products, productName) {
    return products.find(product => product.name.toLowerCase() === productName.toLowerCase());
}

function generateReceipt(cartItems, promoList) {
    let subtotal = calculateSubtotal(cartItems);
    let discountRate = getDiscountRate(subtotal);
    let discountAmount = subtotal * discountRate;
    let afterDiscount = subtotal - discountAmount;

    let rawPromo = prompt("Enter promo code (optional):");
    let promoCode = rawPromo ? rawPromo.trim() : "";
    let promo = promoCode
        ? promoList.find(item => item.code.toLowerCase() === promoCode.toLowerCase())
        : null;
    let promoDiscount = promo ? Math.min(afterDiscount, promo.discountAmount) : 0;
    let finalSubtotal = applyPromoCode(afterDiscount, promoCode, promoList);

    if (promoCode && promo) {
        alert(`Success! You saved ${promoDiscount.toFixed(2)} EGP with your promo code.`);
    } else if (promoCode) {
        alert("Invalid promo code.");
    }

    let tax = calculateTax(finalSubtotal);
    let finalTotal = finalSubtotal + tax;

    let receiptText = "--- Final Receipt ---\n\n";
    for (let i = 0; i < cartItems.length; i++) {
        let item = cartItems[i];
        let lineTotal = item.price * item.quantity;
        receiptText += `${item.name} x${item.quantity} - ${lineTotal.toFixed(2)} EGP\n`;
    }

    receiptText += `\nSubtotal: ${subtotal.toFixed(2)} EGP\n`;
    receiptText += `Discount Rate: ${Math.round(discountRate * 100)}%\n`;
    receiptText += `Discount Amount: ${discountAmount.toFixed(2)} EGP\n`;
    receiptText += `Promo Discount: ${promoDiscount.toFixed(2)} EGP\n`;
    receiptText += `Tax: ${tax.toFixed(2)} EGP\n`;
    receiptText += `Grand Total: ${finalTotal.toFixed(2)} EGP`;

    console.log(receiptText);
    alert(receiptText);
    return receiptText;
}

function runOrderingSystem() {
    let startNewOrder = true;

    do {
        let cartItems = [];

        let rawCategory = prompt("Choose a category to browse: electronics, fashion, or home");
        if (rawCategory === null) break;

        let userCategory = rawCategory.trim().toLowerCase();
        let filteredProducts = productCatalog.filter(product => product.category === userCategory);

        if (filteredProducts.length === 0) {
            alert("No products found in that category.");
        } else {
            let productList = `Products in ${userCategory}:\n`;
            filteredProducts.forEach((product, index) => {
                productList += `${index + 1}. ${product.name} - ${product.price} EGP - Stock: ${product.stock}\n`;
            });
            alert(productList);

            while (true) {
                let rawProductName = prompt("Enter a product name to add to your cart (type 'done' to finish)");
                if (rawProductName === null) break;

                let productName = rawProductName.trim();
                if (!productName || productName.toLowerCase() === "done") {
                    break;
                }

                let selectedProduct = findProductByName(filteredProducts, productName);
                let rawQty = prompt(`How many units of ${productName} would you like?`);
                if (rawQty === null) continue;

                let qty = parseInt(rawQty, 10);

                if (Number.isNaN(qty) || qty <= 0) {
                    alert("Please enter a valid quantity.");
                } else if (!selectedProduct) {
                    alert("Sorry, that product is not in the catalog.");
                } else if (qty > selectedProduct.stock) {
                    alert(`Only ${selectedProduct.stock} units are available in stock.`);
                } else {
                    cartItems.push({ name: selectedProduct.name, price: selectedProduct.price, quantity: qty });
                    selectedProduct.stock -= qty;
                    alert(`Added ${qty} x ${selectedProduct.name} to your cart.`);
                }
            }

            generateReceipt(cartItems, promoCodes);
        }

        startNewOrder = confirm("Would you like to place another order?");
    } while (startNewOrder);
}

runOrderingSystem();
