function calculateSubtotal(items) {
    return items.reduce(
        (subtotal, item) => subtotal + (item.price * item.quantity),
        0
    );
}

function calculateDiscount(subTotal, discountPercent) {
    return subTotal * (discountPercent / 100);
}

function calculateTax(amountAfterDiscount, taxPercent) {
    return amountAfterDiscount * (taxPercent / 100);
}

function createCartSummary(items, discountPercent, taxPercent) {
    const subTotal = calculateSubtotal(items);
    const discount = calculateDiscount(subTotal, discountPercent);
    const amountAfterDiscount = subTotal - discount;
    const tax = calculateTax(amountAfterDiscount, taxPercent);
    const total = amountAfterDiscount + tax;
    /*
    console.log(`Subtotal: $${subTotal.toFixed(2)}`);
    console.log(`Discount: $${discount.toFixed(2)}`);
    console.log(`Tax: $${tax.toFixed(2)}`);
    console.log(`Total: $${total.toFixed(2)}`);
    */
    const summary = {
        subTotal: subTotal,
        discount: discount,
        tax: tax,
        total: total
    };
    return summary;
}

const cartItems = [
  { name: 'Notebook', price: 10, quantity: 2 },
  { name: 'Pen', price: 2, quantity: 5 },
  { name: 'Bag', price: 30, quantity: 1 },
];

console.log(createCartSummary(cartItems, 10, 5));
console.log(calculateSubtotal(cartItems));

const singleItemCart = [{ name: 'Mouse', price: 25, quantity: 2 }];
console.log(createCartSummary(singleItemCart, 0, 10));