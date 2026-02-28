/* eslint-disable @next/next/no-img-element */
import Container from "@/components/Global/Container";
import React, { useContext, useEffect, useState } from "react";
import { IProps } from "./ProductHero.model";
import Heading from "@/components/UI/Heading/Heading";
import styles from "./ProductHero.module.scss";
import border from "assets/border.png";
import { CartContext } from "context/CartContext";
import addFirstProduct from "helpers/addFirstProduct";
import updateCart from "helpers/updateCart";
import cs from "classnames";
import getProductQty from "lib/getProductQty";
import { motion } from "framer-motion";
import { v4 as uuidv4 } from "uuid";
import Loader from "@/components/UI/Loader";
import promotion from "assets/promotion.png";

const ProductHero: React.FC<IProps> = ({ product, setProductInfo }) => {
    const [cart, setCart]: any = useContext(CartContext);
    const [disabled, setDisabled] = useState(false);
    const [qty, setQty] = useState<number | null | undefined>(null);
    const [qtyVariations, setQtyVariations] = useState<any>([]);
    const [showVariations, setShowVariations] = useState<boolean>(false);
    const [currentVariation, setCurrentVariation] = useState<any>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const isClothes = product?.productCategories?.edges?.find(
        (item: any) => item?.node?.name?.toLowerCase() === "koszulki"
    );

    const handleAddToCart = () => {
        if (typeof window !== "undefined") {
            let existingCart = localStorage.getItem("next-cart");
            if (existingCart) {
                existingCart = JSON.parse(existingCart);
                const qtyToBeAdded = 1;
                const updatedCart = updateCart(
                    existingCart,
                    product,
                    qtyToBeAdded
                );
                setCart(updatedCart);
            } else {
                const newCart = addFirstProduct(product);
                setCart(newCart);
            }
        }
    };

    const hadleChooseVariation = (item: any) => {
        setCurrentVariation(item);
        setProductInfo(item);
    };

    const handleAddToCartVariation = (variant: any) => {
        if (typeof window !== "undefined") {
            const productWithVariation = { ...product, variant };
            let existingCart = localStorage.getItem("next-cart");
            if (existingCart) {
                existingCart = JSON.parse(existingCart);
                const qtyToBeAdded = 1;
                const updatedCart = updateCart(
                    existingCart,
                    productWithVariation,
                    qtyToBeAdded
                );
                setCart(updatedCart);
            } else {
                const newCart = addFirstProduct(productWithVariation);
                setCart(newCart);
            }
        }
    };

    useEffect(() => {
        (async () => {
            const resp = await getProductQty(product.databaseId);
            if (resp.stockQuantity === 0 || resp.stockQuantity === null) {
                setDisabled(true);
                setLoading(true);
            } else if (resp.stockQuantity > 0) {
                setDisabled(false);
                setQty(resp.stockQuantity);
                setLoading(true);
            }
            if (resp.variations && resp.variations.edges.length > 0) {
                const modVariant = resp.variations.edges.map((item: any) => {
                    return {
                        ...item.node,
                        isOutOfStock: false,
                    };
                });

                setQtyVariations(modVariant);
                setLoading(true);
            }
        })();
    }, []);

    useEffect(() => {
        if (typeof window !== "undefined" && cart?.products) {
            const currentProduct = cart.products.find(
                (item: any) => item.databaseId === product.databaseId
            );
            if (Number(currentProduct?.qty) === Number(product.stockQuantity)) {
                setDisabled(true);
            } else {
                setDisabled(false);
            }
        }
    }, [cart]);

    useEffect(() => {
        if (typeof window !== "undefined" && cart?.products) {
            if (currentVariation) {
                const updatedVairiant = cart.products.find((el: any) => {
                    return el.variantId === currentVariation.databaseId;
                });
                if (
                    Number(updatedVairiant?.qty) ===
                    Number(currentVariation.stockQuantity)
                ) {
                    setDisabled(true);
                } else {
                    setDisabled(false);
                    currentVariation.isOutOfStock = true;
                }
            }
        }
    }, [currentVariation, cart]);

    const handleVariations = () => {
        if (currentVariation) {
            handleAddToCartVariation(currentVariation);
        } else {
            setShowVariations(true);
        }
    };

    return (
        <div className={styles.container}>
            <img
                src={product.image.sourceUrl}
                alt={product.image.altText}
                className={styles.backgroundImage}
            />
            <div className={styles.background}></div>
            <img
                src={border.src}
                className={styles.border}
                alt="border image"
            />
            <Container className={styles.innerContainer}>
                <>
                    <div>
                        <div className={styles.categories}>
                            {product.productCategories.edges.map(
                                ({ node }: any, index: number) => {
                                    if (node.name === "Uncategorized")
                                        return null;
                                    return (
                                        <React.Fragment key={uuidv4()}>
                                            <p>{node.name}</p>
                                            {index !==
                                                product.productCategories.edges
                                                    .length -
                                                    1 && (
                                                <div
                                                    className={styles.dot}
                                                ></div>
                                            )}
                                        </React.Fragment>
                                    );
                                }
                            )}
                        </div>
                        <Heading size="56" as="h1">
                            {product.name}
                        </Heading>
                        {product?.salePrice ? (
                            <p className={styles.price}>
                                <span
                                    className={cs(
                                        product.salePrice
                                            ? styles.promotion
                                            : ""
                                    )}
                                >
                                    {product.regularPrice}
                                </span>
                                {product.salePrice && (
                                    <span className={styles.salePrice}>
                                        {product.salePrice}
                                    </span>
                                )}
                            </p>
                        ) : null}

                        {loading ? (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.7 }}
                            >
                                {product?.variations?.edges?.length > 0 ? (
                                    <div className={styles.variations}>
                                        <button
                                            onClick={handleVariations}
                                            disabled={disabled}
                                            className={cs(
                                                styles.button,
                                                disabled ? styles.disabled : ""
                                            )}
                                        >
                                            {currentVariation ? (
                                                currentVariation?.onSale ? (
                                                    <div>
                                                        Kup teraz -{" "}
                                                        <span>
                                                            {
                                                                currentVariation?.salePrice
                                                            }
                                                        </span>
                                                        <span
                                                            className={cs(
                                                                styles.promotion,
                                                                styles.small
                                                            )}
                                                        >
                                                            {
                                                                currentVariation?.regularPrice
                                                            }
                                                        </span>
                                                    </div>
                                                ) : (
                                                    `Kup teraz - ${currentVariation?.regularPrice}`
                                                )
                                            ) : (
                                                `Wybierz ${
                                                    isClothes
                                                        ? "rozmiar"
                                                        : "opcję"
                                                }`
                                            )}
                                        </button>
                                        <div
                                            className={cs(
                                                styles.variationsWrapper,
                                                showVariations
                                                    ? styles.show
                                                    : ""
                                            )}
                                        >
                                            {product.variations.edges.map(
                                                (
                                                    { node }: any,
                                                    index: number
                                                ) => {
                                                    const currentQty =
                                                        qtyVariations[index]
                                                            ?.databaseId ==
                                                        node.databaseId
                                                            ? qtyVariations[
                                                                  index
                                                              ]?.stockQuantity
                                                            : 0;
                                                    return (
                                                        <button
                                                            disabled={
                                                                currentQty <= 0
                                                            }
                                                            key={uuidv4()}
                                                            onClick={() => {
                                                                hadleChooseVariation(
                                                                    node
                                                                );
                                                            }}
                                                            className={cs(
                                                                styles.button,
                                                                styles.variationButton,
                                                                currentQty <= 0
                                                                    ? styles.disabled
                                                                    : "",
                                                                currentVariation?.databaseId ===
                                                                    node.databaseId
                                                                    ? styles.active
                                                                    : ""
                                                            )}
                                                        >
                                                            {node.name}
                                                            {node?.onSale &&
                                                                currentQty >
                                                                    0 && (
                                                                    <img
                                                                        alt="promotion"
                                                                        className={
                                                                            styles.promotionImg
                                                                        }
                                                                        src={
                                                                            promotion.src
                                                                        }
                                                                    />
                                                                )}
                                                        </button>
                                                    );
                                                }
                                            )}
                                        </div>
                                    </div>
                                ) : (
                                    <button
                                        disabled={disabled}
                                        onClick={handleAddToCart}
                                        className={cs(
                                            styles.button,
                                            disabled ? styles.disabled : ""
                                        )}
                                    >
                                        {qty && qty > 0
                                            ? `Kup teraz - ${
                                                  product.salePrice
                                                      ? product.salePrice
                                                      : product.regularPrice
                                              }`
                                            : "Brak na stanie"}
                                    </button>
                                )}
                            </motion.div>
                        ) : (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                className={styles.loader}
                            >
                                <Loader />
                            </motion.div>
                        )}
                    </div>
                </>
            </Container>
        </div>
    );
};

export default ProductHero;
