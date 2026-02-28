import createNewProduct from "./createNewProduct";
import getFloatVal from "./getFloatVal";

const addFirstProduct = (product: any) => {
    let isVariantProduct = product.variant;
    let productPrice: any = isVariantProduct
        ? getFloatVal(
              product.variant.salePrice ? product.variant.salePrice : product.variant.regularPrice
          )
        : getFloatVal(product.salePrice ? product.salePrice : product.regularPrice);

    let newCart: any = {
        products: [],
        totalProductsCount: 1,
        totalProductsPrice: parseFloat(productPrice.toFixed(2)),
    };

    const newProduct: any = createNewProduct(product, productPrice);

    newCart.products.push(newProduct);

    localStorage.setItem("next-cart", JSON.stringify(newCart));
    return newCart;
};

export default addFirstProduct;
