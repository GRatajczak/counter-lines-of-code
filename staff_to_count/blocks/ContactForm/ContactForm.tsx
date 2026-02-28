import Container from "@/components/Global/Container";
import Heading from "@/components/UI/Heading/Heading";
import Input from "@/components/UI/Input";
import React, { useState } from "react";
import cs from "classnames";
import { useForm } from "react-hook-form";
import styles from "./ContactForm.module.scss";
import Button from "@/components/UI/Button";
import Phone from "./Phone";
import Mail from "./Mail";
import Link from "next/link";

const ContactForm = ({ options }: any) => {
    const {
        register,
        handleSubmit,
        reset,
        setValue,
        formState: { errors },
    } = useForm();
    const [showSuccess, setShowSuccess] = useState<boolean>(false);
    const [disableButton, setDisableButton] = useState<boolean>(false);
    const [msg, setMsg] = useState<string>("");
    const [showDropdown, setShowDropdown] = useState<boolean>(false);
    const [subjectValue, setSubjectValue] = useState<string>("");
    const subjects = ["Zamówienia", "Kursy", "Sekcje", "Współpraca", "Inne"];
    const sendMessage = (data: any) => {
        fetch("/api/send-mail", {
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
                reset();
                setDisableButton(false);
                setTimeout(() => {
                    setShowSuccess(false);
                }, 3000);
                setSubjectValue("");
            })
            .catch((err) => {
                setMsg("Wystąpił błąd");
                console.log(err.message);
            });
    };
    const onSubmit = (data: any) => {
        const formatedData = {
            ...data,
        };
        setDisableButton(true);
        sendMessage(formatedData);
    };

    return (
        <Container>
            <div>
                <div className={styles.wrapper}>
                    <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
                        <div className={cs(styles.thankyou, showSuccess ? styles.active : "")}>
                            <Heading className={styles.thankyouText} as={"h3"} size="30">
                                {msg}
                            </Heading>
                        </div>
                        <Input
                            {...register("name", { required: "To pole jest wymagane!" })}
                            label="Imię*"
                            error={errors.name}
                            errorMessage={errors.name?.message}
                        />
                        <Input
                            type="email"
                            {...register("email", { required: "To pole jest wymagane!" })}
                            label="E-mail*"
                            error={errors.email}
                            errorMessage={errors.email?.message}
                        />
                        <div
                            className={styles.dropdownWrapper}
                            onClick={() => {
                                setShowDropdown(true);
                            }}
                        >
                            <Input
                                type="text"
                                {...register("subject", { required: "To pole jest wymagane!" })}
                                label="Wybierz temat*"
                                error={errors.subject}
                                active={subjectValue}
                                value={subjectValue}
                                errorMessage={errors.subject?.message}
                            />
                            {showDropdown && (
                                <div className={styles.dropdown}>
                                    {subjects.map((item: any) => (
                                        <div
                                            key={item}
                                            className={styles.dropdownItem}
                                            onClick={() => {
                                                setShowDropdown(false);
                                                setSubjectValue(item);
                                                setValue("subject", item);
                                            }}
                                        >
                                            {item}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                        {showDropdown && (
                            <div
                                onClick={() => {
                                    setShowDropdown(false);
                                }}
                                className={styles.close}
                            ></div>
                        )}
                        <Input
                            {...register("message", { required: "To pole jest wymagane!" })}
                            asTextArea
                            label="Treść*"
                            error={errors.subject}
                            errorMessage={errors.subject?.message}
                        />
                        <div className={styles.wrapperFlex}>
                            <p className={styles.privacyPolicyText}>
                                Wysyłając ten formularz zgodę na przetwarzanie danych osobowych
                                przez Letki wspin według zasad opisanych w{" "}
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
                    <div className={styles.rightWrapper}>
                        <div className={styles.flexWrapper}>
                            <Phone /> <a href={`tel:${options.telefon}`}>{options.telefon}</a>
                        </div>
                        <div className={styles.flexWrapper}>
                            <Mail /> <a href={`mailto:${options.email}`}>{options.email}</a>
                        </div>
                    </div>
                </div>
            </div>
        </Container>
    );
};

export default ContactForm;
