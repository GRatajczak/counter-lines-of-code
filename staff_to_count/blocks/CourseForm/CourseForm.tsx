import React, { useState } from "react";
import Heading from "@/components/UI/Heading/Heading";
import Container from "@/components/Global/Container";
import { IProps } from "./CourseForm.model";
import Button from "@/components/UI/Button";
import Input from "@/components/UI/Input";
import { useForm } from "react-hook-form";
import styles from "./CourseForm.module.scss";
import { useRouter } from "next/router";
import cs from "classnames";
import Link from "next/link";

const CourseForm: React.FC<IProps> = ({ title, informations }) => {
    const {
        register,
        handleSubmit,
        reset,
        setValue,
        formState: { errors },
    } = useForm();
    const [showSuccess, setShowSuccess] = useState<boolean>(false);
    const [disableButton, setDisableButton] = useState<boolean>(false);
    const { query } = useRouter();
    const [showDropdown, setShowDropdown] = useState<boolean>(false);
    const [msg, setMsg] = useState<string>("");
    const [date, setDate] = useState<string>("");

    const sendMessage = (data: any) => {
        console.log(data);

        fetch("/api/send-course-mail", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
        })
            .then((res) => {
                return res.json();
            })
            .then((res) => {
                setMsg(res.message);
                setShowSuccess(true);
                setDisableButton(false);
                setTimeout(() => {
                    setShowSuccess(false);
                }, 3000);
                reset();
                setDate("");
            })
            .catch((err) => {
                setMsg("Wystąpił błąd");
                console.log(err.message);
            });
    };

    const onSubmit = (data: any) => {
        console.log(data);

        const formatedData = {
            ...data,
            date: date ? date : "Brak daty",
            course: query.slug,
        };
        setDisableButton(true);
        sendMessage(formatedData);
    };

    return (
        <Container>
            <>
                <div className={styles.headerWrapper}>
                    <Heading
                        className={styles.contactHeading}
                        as={"h2"}
                        size="48"
                    >
                        {title}
                    </Heading>
                    <div></div>
                </div>
                <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
                    <div
                        className={cs(
                            styles.thankyou,
                            showSuccess ? styles.active : ""
                        )}
                    >
                        <Heading
                            className={styles.thankyouText}
                            as={"h3"}
                            size="30"
                        >
                            {msg}
                        </Heading>
                    </div>
                    <Input
                        {...register("name", {
                            required: "To pole jest wymagane!",
                        })}
                        label="Imię*"
                        error={errors.name}
                        errorMessage={errors.name?.message}
                    />
                    <Input
                        type="email"
                        {...register("email", {
                            required: "To pole jest wymagane!",
                        })}
                        label="E-mail*"
                        error={errors.email}
                        errorMessage={errors.email?.message}
                    />
                    <Input
                        type="text"
                        {...register("phoneNumber", {
                            // pattern:
                            //     /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/,
                            required: "To pole jest wymagane!",
                        })}
                        label="Numer telefonu*"
                        error={errors.phoneNumber}
                        errorMessage={errors.phoneNumber?.message}
                    />
                    <Input
                        type="number"
                        {...register("people", {
                            required: "To pole jest wymagane!",
                        })}
                        label="Ilość osób*"
                        error={errors.people}
                        errorMessage={errors.people?.message}
                    />
                    {informations.dates && (
                        <div
                            className={styles.dropdownWrapper}
                            onClick={() => {
                                setShowDropdown(true);
                            }}
                        >
                            <Input
                                type="text"
                                {...register("date", {
                                    required: "To pole jest wymagane!",
                                })}
                                label="Data kursu*"
                                error={errors.date}
                                active={date}
                                value={date}
                                errorMessage={errors.date?.message}
                            />
                            {showDropdown && (
                                <div className={styles.dropdown}>
                                    {informations.dates.map((item: any) => (
                                        <div
                                            key={item}
                                            className={styles.dropdownItem}
                                            onClick={() => {
                                                setShowDropdown(false);
                                                setDate(
                                                    `${item.date} - ${item.datetwo}`
                                                );
                                                setValue(
                                                    "date",
                                                    `${item.date} - ${item.datetwo}`
                                                );
                                            }}
                                        >
                                            {item.date} - {item.datetwo}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}

                    {showDropdown && (
                        <div
                            onClick={() => {
                                setShowDropdown(false);
                            }}
                            className={styles.close}
                        ></div>
                    )}

                    <Input
                        {...register("message", {
                            required: "To pole jest wymagane!",
                        })}
                        asTextArea
                        label="Treść wiadomości*"
                        error={errors.message}
                        errorMessage={errors.message?.message}
                    />
                    <div className={styles.wrapper}>
                        <p className={styles.privacyPolicyText}>
                            Wysyłając ten formularz zgodę na przetwarzanie
                            danych osobowych przez Letki wspin według zasad
                            opisanych w{" "}
                            <Link href="/polityka-prywatnosci">
                                <a>polityce prywatności</a>
                            </Link>
                            .
                        </p>
                        <Button
                            disabled={disableButton}
                            type="submit"
                            className={styles.formButton}
                        >
                            <>Wyślij</>
                        </Button>
                    </div>
                </form>
            </>
        </Container>
    );
};

export default CourseForm;
