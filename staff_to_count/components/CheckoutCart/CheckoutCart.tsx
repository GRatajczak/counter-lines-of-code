import { CartContext } from "context/CartContext";
import { checkProductsQty } from "lib/checkProductsQty";
import React, { useContext, useEffect, useState } from "react";
import CartProduct from "../Cart/CartProduct";
import Container from "../Global/Container";
import Button from "../UI/Button";
import Content from "../UI/Content";
import Heading from "../UI/Heading";
import Input from "../UI/Input";
import styles from "./CheckoutCart.module.scss";
import { checkCoupon } from "lib/checkCoupon";

const CheckoutCart = () => {
    const [cart, _]: any = useContext(CartContext);
    const [coupon, setCoupon]: any = useState<string>("");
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

    return cart?.products?.length > 0 ? (
        <Container className={styles.checkoutCartContainer}>
            <>
                <Heading>Twoje produkty</Heading>
                <div>
                    {cart?.products?.length > 0 &&
                        cart?.products?.map((product: any, index: number) => {
                            return (
                                <CartProduct
                                    checkout
                                    styles={styles}
                                    product={product}
                                    key={index}
                                    avaibleProducts={products}
                                />
                            );
                        })}
                </div>
                <div className={styles.flexWrapper}>
                    <div className={styles.couponWrapper}>
                        {/* <Input
                            onChange={(e: any) => setCoupon(e.target.value)}
                            label="Wpisz kod kuponu"
                        />
                        <Button disabled={!coupon} onClick={check} className={styles.couponButton}>
                            <>Dodaj</>
                        </Button> */}
                    </div>
                    {cart && (
                        <Content
                            className={styles.contentParagraph}
                            content={`Całkowity koszt zamówienia to <b>${(
                                cart.totalProductsPrice + 20
                            ).toFixed(
                                2
                            )} zł</b> (w tym opłata przesyłki 20 zł).`}
                        />
                    )}
                </div>
            </>
        </Container>
    ) : null;
};

export default CheckoutCart;
