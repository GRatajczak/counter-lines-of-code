import React from "react";
import dynamic from "next/dynamic";

const Hero = dynamic(() => import("blocks/Hero"));
const AboutCenter = dynamic(() => import("blocks/AboutCenter"));
const Courses = dynamic(() => import("blocks/Courses"));
const FAQ = dynamic(() => import("blocks/FAQ"));
const SubHero = dynamic(() => import("blocks/SubHero"));
const AboutUsContent = dynamic(() => import("blocks/AboutUsContent"));
const ThreeParagraphs = dynamic(() => import("blocks/ThreeParagraphs"));
const Price = dynamic(() => import("blocks/Price"));
const ImageBlock = dynamic(() => import("blocks/Image"));
const CoursePlan = dynamic(() => import("blocks/CoursePlan"));
const IconsAndTitle = dynamic(() => import("blocks/IconsAndTitles"));
const TextContent = dynamic(() => import("blocks/TextContent"));
const CourseForm = dynamic(() => import("blocks/CourseForm"));
const ContactForm = dynamic(() => import("blocks/ContactForm"));
const Gallery = dynamic(() => import("blocks/Gallery"));
const LastestProducts = dynamic(() => import("blocks/LastestProducts"));
const ThankYou = dynamic(() => import("blocks/ThankYou"));
const Instagram = dynamic(() => import("blocks/Instagram"));

const blocksHandler = (blocks: any, courseInformation?: any, options?: any) => {
    if (!blocks || !blocks.length) return [];

    return blocks.map((el: any, index: number) => {
        if (el.name === "acf/hero") {
            return <Hero key={index} {...el.hero} />;
        }
        if (el.name === "acf/aboutcenter") {
            return <AboutCenter key={index} {...el.AboutCenter} />;
        }
        if (el.name === "acf/courses") {
            return <Courses key={index} {...el.blockCourses} />;
        }
        if (el.name === "acf/faq") {
            return <FAQ key={index} {...el.blockFaq} />;
        }
        if (el.name === "acf/subhero") {
            return <SubHero key={index} {...el.blockSubhero} informations={courseInformation} />;
        }
        if (el.name === "acf/aboutuscontent") {
            return <AboutUsContent key={index} {...el.blockAboutUsContent} />;
        }
        if (el.name === "acf/threeparagraphs") {
            return <ThreeParagraphs key={index} {...el.blockThreeparagraphs} />;
        }
        if (el.name === "acf/price") {
            return <Price key={index} {...el.blockPrice} />;
        }
        if (el.name === "acf/image") {
            return <ImageBlock key={index} {...el.blockImage} />;
        }
        if (el.name === "acf/courseplan") {
            return <CoursePlan key={index} {...el.blockCoursePlan} />;
        }
        if (el.name === "acf/iconsandtitles") {
            return <IconsAndTitle key={index} {...el.blockIconsAndTitles} />;
        }
        if (el.name === "acf/textcontent") {
            return <TextContent key={index} {...el.blockContent} />;
        }
        if (el.name === "acf/courseform") {
            return (
                <CourseForm key={index} {...el.blockCourseForm} informations={courseInformation} />
            );
        }
        if (el.name === "acf/contactform") {
            return <ContactForm key={index} options={options} />;
        }
        if (el.name === "acf/gallery") {
            return <Gallery key={index} {...el.blocksGallery} />;
        }
        if (el.name === "acf/lastestproducts") {
            return <LastestProducts key={index} {...el.blockLastestProducts} />;
        }
        if (el.name === "acf/thankyoupage") {
            return <ThankYou key={index} {...el.blockThankYou} />;
        }
        if (el.name === "acf/instagram") {
            return <Instagram key={index} options={options} />;
        }
    });
};

export default blocksHandler;
