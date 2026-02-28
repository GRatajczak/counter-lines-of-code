import React, { useContext, useEffect, useState } from "react";
import cs from "classnames";
import styles from "./Cart.module.scss";
import { CartContext } from "context/CartContext";
import { IProps } from "./Cart.module";
import Heading from "components/UI/Heading/Heading";
import Link from "next/link";
import Burger from "../UI/Burger";
import CartProduct from "./CartProduct";
import { checkProductsQty } from "lib/checkProductsQty";
import { motion } from "framer-motion";

const Cart: React.FC<IProps> = ({ openCart, setOpenCart }) => {
    const [cart, setCart]: any = useContext(CartContext);
    const [products, setProducts]: any = useState<any>();

    useEffect(() => {
        (async () => {
            let slugs = "";
            cart?.products?.forEach((item: any, index: number) => {
                const comma = index === cart.products.length - 1 ? "" : ",";
                slugs += '"' + item.slug + '"' + comma;
            });

            const respo = await checkProductsQty(slugs);
            setProducts(respo);
        })();
    }, [cart]);

    const variants = {
        show: {
            transform: "translateX(0%)",
        },
        hide: {
            transform: "translateX(100%)",
        },
    };


    return (
        <>
            <div
                onClick={() => setOpenCart(false)}
                className={cs(
                    styles.overlay,
                    openCart ? styles.overlayOpen : ""
                )}
            ></div>
            <motion.div
                variants={variants}
                initial={{
                    transform: "translateX(100%)",
                }}
                transition={{ type: "tween" }}
                animate={openCart ? "show" : "hide"}
                className={styles.cart}
            >
                <Heading as={"h3"} size="30">
                    <>
                        Twój koszyk{" "}
                        <span>
                            {(cart?.products?.length === 0 ||
                                !cart?.products?.length) &&
                                "jest pusty!"}
                        </span>
                    </>
                </Heading>
                <Burger
                    className={styles.exit}
                    active
                    callback={() => setOpenCart(false)}
                />
                {cart?.products?.length > 0 &&
                    cart?.products?.map((product: any, index: number) => {
                        return (
                            <CartProduct
                                styles={styles}
                                product={product}
                                key={index}
                                avaibleProducts={products}
                            />
                        );
                    })}

                {(cart?.products?.length > 0 || cart?.products?.length) && (
                    <Link href={"/podsumowanie"}>
                        <a className={styles.link}>
                            Zamów - {cart?.totalProductsPrice?.toFixed(2)} zł
                        </a>
                    </Link>
                )}
            </motion.div>
        </>
    );
};

export default Cart;
