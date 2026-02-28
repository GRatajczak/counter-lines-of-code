import React from "react";
import { IProps } from "./Courses.model";
import styles from "./Courses.module.scss";
import HeadingAndText from "@/components/HeadingAndText/HeadingAndText";
import Container from "@/components/Global/Container";
import Course from "@/components/Course";
import Button from "@/components/UI/Button";

const Courses: React.FC<IProps> = ({ kursy, courses, content, title, link }) => {
    return (
        <Container>
            <>
                <HeadingAndText content={content} heading={title} />
                <div className={styles.wrapper}>
                    {kursy.map((course: any, index: number) => {
                        return (
                            <Course
                                key={index}
                                image={course.featuredImage.node}
                                max={course.courseInformations.people.max}
                                min={course.courseInformations.people.min}
                                place={course.courseInformations.place}
                                price={course.courseInformations.price}
                                title={course.title}
                                link={"/kursy/" + course.slug}
                            />
                        );
                    })}
                </div>
                {link && (
                    <Button asLink href={link} className={styles.link}>
                        <> Zobacz więcej</>
                    </Button>
                )}
            </>
        </Container>
    );
};
export default Courses;
