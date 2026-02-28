import isProductInCart from "./isProductInCart";

const removeItemFromCart = (product: any) => {
    let existingCart: any = localStorage.getItem("next-cart");
    existingCart = JSON.parse(existingCart);

    if (existingCart.products.length === 1) {
        localStorage.removeItem("next-cart");
        return null;
    }
    const isProductWithVariations = product.variant;
    const productExistIndex = isProductInCart(
        existingCart.products,
        product,
        isProductWithVariations
    );

    if (productExistIndex > -1) {
        const productToBeRemoved = existingCart.products[productExistIndex];
        const qtyToBeRemovedFromTotal = productToBeRemoved.qty;
        const priceToBeRemovedFromTotal = productToBeRemoved.totalPrice;

        let updatedCart = existingCart;

        updatedCart.products.splice(productExistIndex, 1);
        updatedCart.totalProductsPrice = updatedCart.totalProductsPrice - priceToBeRemovedFromTotal;
        updatedCart.totalProductsCount = updatedCart.totalProductsCount - qtyToBeRemovedFromTotal;

        localStorage.setItem("next-cart", JSON.stringify(updatedCart));
        return updatedCart;
    } else {
        return existingCart;
    }
};

export default removeItemFromCart;
