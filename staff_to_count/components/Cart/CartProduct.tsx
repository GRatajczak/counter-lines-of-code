import Image from "next/image";
import React, { useState, useContext, useEffect } from "react";
import updateCart from "helpers/updateCart";
import { CartContext } from "context/CartContext";
import Remove from "./Remove";
import removeItemFromCart from "helpers/removeItemFromCart";
import cs from "classnames";
import Link from "next/link";
import promotion from "assets/promotion.png";

const CartProduct = ({ product, styles, avaibleProducts, checkout }: any) => {
    const [cart, setCart]: any = useContext(CartContext);
    const [cartQty, setCartQty] = useState<number>(
        cart?.products?.find((p: any) => {
            if (product.variantId) {
                return product.variantId === p.variantId;
            } else if (product.databaseId) {
                return product.databaseId === p.databaseId;
            }
        })?.qty
    );
    const [disabled, setDisabled] = useState(false);
    const [sku, setSKU] = useState<number>(0);
    const [isOutOfStock, setIsOutOfStock] = useState(false);

    useEffect(() => {
        setCartQty(
            cart?.products?.find((p: any) => {
                if (product.variantId) {
                    return product.variantId === p.variantId;
                } else if (product.databaseId) {
                    return product.databaseId === p.databaseId;
                }
            })?.qty
        );
    }, [cart]);

    useEffect(() => {
        if (cartQty === 0 || cartQty < 0) {
            handleRemoveItem();
        }
    }, [cartQty]);

    useEffect(() => {
        const currentProduct = avaibleProducts?.find((item: any) => {
            if (item?.node?.variations) {
                return item.node.variations.edges.find((v: any) => {
                    return v.node.databaseId === product.variantId;
                });
            } else {
                return product.databaseId === item.node.databaseId;
            }
        });
        if (currentProduct) {
            if (currentProduct.node.variations) {
                const productVariation =
                    currentProduct.node.variations.edges.find(
                        (v: any) => v.node.databaseId === product.variantId
                    );
                setSKU(productVariation?.node?.stockQuantity);
                if (
                    productVariation?.node?.stockQuantity &&
                    productVariation.node.stockQuantity > 0
                ) {
                    setIsOutOfStock(false);
                } else {
                    setIsOutOfStock(true);
                }
            } else {
                setSKU(currentProduct.node.stockQuantity);
                if (
                    currentProduct.node.stockQuantity > 0 &&
                    currentProduct.node.stockQuantity
                ) {
                    setIsOutOfStock(false);
                } else {
                    setIsOutOfStock(true);
                }
            }
        }
    }, [avaibleProducts]);

    const handleAddMore = (product: any, currentQty: number) => {
        if (typeof window !== "undefined") {
            let existingCart: any = localStorage.getItem("next-cart");
            existingCart = JSON.parse(existingCart);
            setCartQty((oldQt) => oldQt + currentQty);
            const updatedCart: any = updateCart(
                existingCart,
                product,
                Number(currentQty)
            );
            setCart(updatedCart);
        }
    };

    const handleRemoveItem = () => {
        const updatedCart = removeItemFromCart(product);
        setCart(updatedCart);
    };

    useEffect(() => {
        if (typeof window !== "undefined" && cart?.products) {
            if (product.variantId) {
                const currentProduct = cart.products.find(
                    (item: any) => item.variantId === product.variantId
                );

                if (Number(currentProduct?.qty) === Number(sku)) {
                    setDisabled(true);
                } else {
                    setDisabled(false);
                }
            } else {
                const currentProduct = cart.products.find(
                    (item: any) => item.databaseId === product.databaseId
                );

                if (Number(currentProduct?.qty) === Number(sku)) {
                    setDisabled(true);
                } else {
                    setDisabled(false);
                }
            }
        }
    }, [cart, sku]);

    return (
        <div className={styles.cartProduct}>
            <div className={styles.imageWrapper}>
                {product?.variant?.onSale && (
                    <img
                        className={styles.promotion}
                        src={promotion.src}
                        alt="promotion"
                        style={{
                            position: "absolute",
                            top: "0",
                            right: "0",
                            width: "32px",
                            height: "32px",
                            objectFit: "cover",
                            zIndex: 1,
                        }}
                    />
                )}
                {isOutOfStock ? (
                    <div className={styles.outOfTheStock}>
                        <p className={styles.outOfStock}>Brak w magazynie</p>
                    </div>
                ) : null}
                <Link href={`/produkt/${product.slug}`}>
                    <a>
                        <Image
                            objectFit="cover"
                            width={400}
                            height={300}
                            src={product.image.sourceUrl}
                            alt={product.image.sourceUrl}
                            style={{ borderRadius: "6px" }}
                        />
                    </a>
                </Link>
            </div>
            <div className={styles.wrapper}>
                <Link href={`/produkt/${product.slug}`}>
                    <a>
                        <p className={styles.name}>{product.name}</p>
                    </a>
                </Link>
                {!checkout ? (
                    <Remove
                        onClick={handleRemoveItem}
                        className={styles.remove}
                    />
                ) : null}
            </div>
            {checkout ? (
                <p className={styles.price}>
                    {(product.price * product.qty).toFixed(2)} zł
                </p>
            ) : null}
            <div className={styles.priceWrapper}>
                {!checkout ? (
                    <p className={styles.price}>
                        {(product.price * product.qty).toFixed(2)} zł
                    </p>
                ) : null}

                <div className={styles.wrapperQty}>
                    <button onClick={() => handleAddMore(product, -1)}>
                        -
                    </button>

                    <span>{cartQty}</span>
                    <button
                        className={cs(disabled ? styles.disabled : "")}
                        disabled={disabled}
                        onClick={() => handleAddMore(product, 1)}
                    >
                        +
                    </button>
                </div>
            </div>

            {checkout ? (
                <Remove onClick={handleRemoveItem} className={styles.remove} />
            ) : null}
        </div>
    );
};

export default CartProduct;
