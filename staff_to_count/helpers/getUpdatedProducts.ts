import createNewProduct from "./createNewProduct";
import getFloatVal from "./getFloatVal";
import isProductInCart from "./isProductInCart";

const getUpdatedProducts = (
    existingProductInCart: any,
    product: any,
    qtyToBeAdded: any,
    newQty: any = false
) => {
    const isProductWithVariations = product.variant;
    const productsExistsIndex: any = isProductInCart(
        existingProductInCart,
        product,
        isProductWithVariations
    );
    if (productsExistsIndex > -1) {
        let updatedProducts: any = existingProductInCart;
        let updatedProduct: any = updatedProducts[productsExistsIndex];

        let productPrice = updatedProduct.price;

        updatedProduct.qty = newQty
            ? parseInt(newQty)
            : parseInt(updatedProduct.qty + qtyToBeAdded);

        let newTotalPrice: number = Number(productPrice) * updatedProduct.qty;

        updatedProduct.totalPrice = parseFloat(String(newTotalPrice)).toFixed(2);

        return updatedProducts;
    } else {
        const isProductWithVariations = product.variant;
        let productPrice: any = isProductWithVariations
            ? getFloatVal(
                  product.variant.salePrice
                      ? product.variant.salePrice
                      : product.variant.regularPrice
              )
            : getFloatVal(product.salePrice ? product.salePrice : product.regularPrice);

        const newProduct = createNewProduct(product, productPrice, qtyToBeAdded);
        existingProductInCart.push(newProduct);
        return existingProductInCart;
    }
};

export default getUpdatedProducts;
