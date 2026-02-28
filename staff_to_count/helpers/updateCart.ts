import getUpdatedProducts from "./getUpdatedProducts";

const updateCart = (
    existingCart: any,
    product: any,
    qtyToBeAdded: number,
    newQty: boolean = false
) => {
    const updatedProducts = getUpdatedProducts(
        existingCart.products,
        product,
        qtyToBeAdded,
        newQty
    );

    const addPrice = (total: any, item: any) => {
        total.totalPrice += Number(item.totalPrice);
        total.qty += item.qty;
        return total;
    };

    let total = updatedProducts.reduce(addPrice, { totalPrice: 0, qty: 0 });
    const updatedCart = {
        products: updatedProducts,
        totalProductsCount: parseInt(total.qty),
        totalProductsPrice: parseFloat(total.totalPrice),
    };

    localStorage.setItem("next-cart", JSON.stringify(updatedCart));

    return updatedCart;
};

export default updateCart;
