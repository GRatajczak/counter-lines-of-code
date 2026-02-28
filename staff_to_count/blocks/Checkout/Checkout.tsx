/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @next/next/no-img-element */
import Container from "@/components/Global/Container";
import React, { useCallback, useContext, useEffect, useState } from "react";
import { CartContext } from "context/CartContext";
import Input from "@/components/UI/Input";
import Button from "@/components/UI/Button";
import { useForm } from "react-hook-form";
import styles from "./Checkout.module.scss";
import Checkbox from "@/components/UI/Checkbox";
import p24 from "./metody.png";
import Content from "@/components/UI/Content";
import Link from "next/link";
import debounce from "lodash.debounce";
import cs from "classnames";
import { checkProductsQty } from "lib/checkProductsQty";
import CheckoutCart from "@/components/CheckoutCart/CheckoutCart";
import Heading from "@/components/UI/Heading";
import Loader from "@/components/UI/Loader";

const Checkout = () => {
    const [cart, _]: any = useContext(CartContext);
    const {
        register,
        handleSubmit,
        setValue,
        watch,
        formState: { errors },
    } = useForm();
    const [disableButton, setDisableButton] = useState<boolean>(false);
    const [showDropdown, setShowDropdown] = useState<boolean>(false);
    const [inpostAddress, setInpostAddress] = useState<string>("");
    const [inpostPoints, setInpostPoints] = useState<any>([]);
    const [isOutOfStock, setIsOutOfStock] = useState<boolean>(false);
    const [search, setSearch] = useState<string>("");
    const onSubmit = async (data: any) => {
        setDisableButton(true);

        const items = cart.products.map((item: any) => ({
            name: item.name,
            productId: item.databaseId,
            quantity: item.qty,
            total: Number(item.totalPrice),
        }));

        const respo = await fetch("/api/create-order", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                items,
                data,
            }),
        });
        const resp = await respo.json();
        if (resp.token) {
            window.location.href = `${process.env.NEXT_PUBLIC_P24_TRN}${resp.token}`;
        } else {
            setDisableButton(false);
        }
    };
    const fv = watch("fv");
    const changeHandler = (event: any) => {
        setSearch(event.target.value);
    };
    const debouncedChangeHandler: any = useCallback(debounce(changeHandler, 300), []);
    useEffect(() => {
        (async () => {
            const respo = await fetch("/api/get-points", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    city: search?.charAt(0)?.toUpperCase() + search?.slice(1),
                }),
            });
            const resp = await respo.json();
            setInpostPoints(resp.items);
        })();
    }, [search]);

    useEffect(() => {
        (async () => {
            let slugs = "";
            cart?.products?.forEach((item: any, index: number) => {
                const comma = index === cart.products.length - 1 ? "" : ",";
                slugs += '"' + item.slug + '"' + comma;
            });

            const respo = await checkProductsQty(slugs);
            const products = respo?.map(({ node }: any, index: number) => {
                return {
                    name: node.slug,
                    databaseId: node.databaseId,
                    stockQuantity: node?.variant ? node?.variant.stockQuantity : node.stockQuantity,
                };
            });

            const isAvailable = products?.every((item: any) => {
                return item?.stockQuantity !== null && item?.stockQuantity > 0;
            });

            setDisableButton(!isAvailable);
            setIsOutOfStock(isAvailable);
        })();
    }, [cart]);

    return (
        <Container>
            <div style={{ position: "relative" }}>
                <CheckoutCart />
                <div className={styles.overlay} style={{ display: !cart ? "flex" : "none" }}>
                    <Heading>Twój koszyk jest pusty!</Heading>
                </div>
                <Heading>Twoje informacje</Heading>
                <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
                    <div className={styles.formWrapper}>
                        <div className={styles.flexWrapper}>
                            <Input
                                {...register("firstName", { required: "To pole jest wymagane!" })}
                                label="Imię*"
                                error={errors.firstName}
                                errorMessage={errors.firstName?.message}
                            />
                            <Input
                                {...register("lastName", { required: "To pole jest wymagane!" })}
                                label="Nazwisko*"
                                error={errors.lastName}
                                errorMessage={errors.lastName?.message}
                            />
                        </div>

                        <div className={styles.flexWrapper}>
                            <Input
                                type="email"
                                {...register("email", {
                                    required: "To pole jest wymagane!",
                                    pattern: {
                                        value: /^(([^<>()[\]\.,;:\s@\"]+(\.[^<>()[\]\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\.,;:\s@\"]+\.)+[^<>()[\]\.,;:\s@\"]{2,})$/i,
                                        message: "Niepoprawny e-mail!",
                                    },
                                })}
                                label="E-mail*"
                                error={errors.email}
                                errorMessage={errors.email?.message}
                            />
                            <Input
                                {...register("phone", {
                                    required: "To pole jest wymagane!",
                                    pattern: {
                                        value: /^\d{9}$/,
                                        message: "Niepoprawny format numeru telefonu!",
                                    },
                                })}
                                label="Telefon*"
                                error={errors.phone}
                                errorMessage={errors.phone?.message}
                            />
                        </div>
                        {showDropdown && (
                            <div
                                onClick={() => {
                                    setSearch("");
                                    setShowDropdown(false);
                                }}
                                className={styles.close}
                            ></div>
                        )}
                        <div
                            className={styles.inpostWrapper}
                            onClick={() => {
                                setShowDropdown(true);
                            }}
                        >
                            <Input
                                type="text"
                                {...register("inpost", {
                                    required: "To pole jest wymagane!",
                                })}
                                active={Boolean(inpostAddress)}
                                value={inpostAddress}
                                label="Adres paczkomatu*"
                                error={errors.inpost}
                                errorMessage={errors.inpost?.message}
                            />

                            <div
                                className={cs(
                                    styles.inpostDropdown,
                                    showDropdown ? styles.show : ""
                                )}
                            >
                                <Input
                                    noMarginBottom
                                    type="text"
                                    onChange={debouncedChangeHandler}
                                    label="Wpisz nazwę miasta aby wyszukać paczkomat np. Warszawa"
                                />
                                <div className={styles.dropdownWrapper}>
                                    {inpostPoints.map((item: any) => (
                                        <div
                                            key={item.name}
                                            className={styles.inpostDropdownItem}
                                            onClick={() => {
                                                setInpostAddress(
                                                    `${item.name}, ${item.address.line1}, ${item.address.line2}`
                                                );
                                                setValue(
                                                    "inpost",
                                                    `${item.name}, ${item.address.line1}, ${item.address.line2}`
                                                );
                                                setShowDropdown(false);
                                            }}
                                        >
                                            {item.name}, {item.address.line1} {item.address.line2}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                        <Input
                            {...register("customerNote", {})}
                            asTextArea
                            label="Uwagi do zamówienia"
                        />
                        <Checkbox id="fv" {...register("fv")}>
                            <>Chce otrzymać fakturę VAT</>
                        </Checkbox>
                        {fv && (
                            <div>
                                <Input
                                    type="text"
                                    {...register("companyName", {
                                        required: fv ? "To pole jest wymagane!" : false,
                                    })}
                                    label="Nazwa firmy*"
                                    error={errors.companyName}
                                    errorMessage={errors.companyName?.message}
                                />
                                <div className={styles.flexWrapper}>
                                    <Input
                                        type="text"
                                        {...register("nip", {
                                            required: fv ? "To pole jest wymagane!" : false,
                                        })}
                                        label="NIP*"
                                        error={errors.nip}
                                        errorMessage={errors.nip?.message}
                                    />
                                    <Input
                                        type="text"
                                        {...register("postCode", {
                                            required: fv ? "To pole jest wymagane!" : false,
                                        })}
                                        label="Kod pocztowy*"
                                        error={errors.postCode}
                                        errorMessage={errors.postCode?.message}
                                    />
                                </div>
                                <div className={styles.flexWrapper}>
                                    <Input
                                        type="text"
                                        {...register("address", {
                                            required: fv ? "To pole jest wymagane!" : false,
                                        })}
                                        label="Ulica, numer mieszkania/domu*"
                                        error={errors.address}
                                        errorMessage={errors.address?.message}
                                    />

                                    <Input
                                        type="text"
                                        {...register("address2", {
                                            required: fv ? "To pole jest wymagane!" : false,
                                        })}
                                        label="Miejscowość*"
                                        error={errors.address2}
                                        errorMessage={errors.address2?.message}
                                    />
                                </div>
                            </div>
                        )}
                    </div>
                    <div className={styles.contentWrapper}>
                        <Content
                            className={styles.contentParagraph}
                            content="Twoje dane osobowe będą użyte do przetworzenia zamówienia, ułatwienia
                        korzystania ze strony internetowej oraz innych celów opisanych w naszej
                        polityka prywatności."
                        />

                        <Checkbox
                            id="regulationAccept"
                            {...register("regulationAccept", {
                                required: "To pole jest wymagane!",
                            })}
                            error={errors.regulationAccept}
                            errorMessage={errors.regulationAccept?.message}
                        >
                            <>
                                Oświadczam, że zapoznałem się z{" "}
                                <a
                                    rel="noreferrer"
                                    target="_blank"
                                    href="https://www.przelewy24.pl/regulamin"
                                >
                                    regulaminem
                                </a>{" "}
                                i{" "}
                                <a
                                    rel="noreferrer"
                                    target="_blank"
                                    href="https://www.przelewy24.pl/obowiazek-informacyjny-rodo-platnicy"
                                >
                                    {" "}
                                    obowiązkiem informacyjnym{" "}
                                </a>{" "}
                                serwisu Przelewy24*
                            </>
                        </Checkbox>
                        <Checkbox
                            id="regulamin"
                            {...register("regulamin", { required: "To pole jest wymagane!" })}
                            error={errors.regulamin}
                            errorMessage={errors.regulamin?.message}
                        >
                            <>
                                Wyrażam zgodę na przetwarzanie przez Letki Wspin moich danych
                                osobowych niezbędnych do realizacji zamówienia oraz akceptuję{" "}
                                <Link href="/regulamin-sklepu">
                                    <a rel="noreferrer" target="_blank">
                                        regulamin sklepu
                                    </a>
                                </Link>
                                *
                            </>
                        </Checkbox>

                        {cart && isOutOfStock ? (
                            <Button
                                disabled={disableButton}
                                type="submit"
                                className={styles.formButton}
                            >
                                <>Zamawiam i płacę</>
                            </Button>
                        ) : (
                            <Loader />
                        )}
                    </div>
                </form>
                <img className={styles.logo} src={p24.src} alt="metody platnosci przelewy 24" />
            </div>
        </Container>
    );
};

export default Checkout;
