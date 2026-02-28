const isProductInCart = (
    existingProductsInCart: any,
    product: any,
    isProductWithVariations: boolean
) => {
    const returnItemThatExist = (item: any) => {
        if (product.databaseId === item.databaseId) return item;
    };
    const returnItemThatExistWithVariations = (item: any) => {
        if (product.variant.databaseId === item.variantId) return item;
    };
    const newArray = existingProductsInCart.filter(
        isProductWithVariations ? returnItemThatExistWithVariations : returnItemThatExist
    );

    return existingProductsInCart.indexOf(newArray[0]);
};

export default isProductInCart;
