const createNewProduct = (product: any, productPrice: any, qty: any = 1) => {
    let isVariantProduct = product.variant;

    return {
        databaseId: product.databaseId,
        image: product.image,
        name: isVariantProduct ? product.variant.name : product.name,
        price: productPrice,
        qty,
        variantId: isVariantProduct ? product.variant.databaseId : null,
        variant: product.variant,
        totalPrice: parseFloat((productPrice * qty).toFixed(2)),
        weight: product.weight,
        length: product.length,
        height: product.height,
        width: product.width,
        slug: product.slug,
    };
};

export default createNewProduct;
