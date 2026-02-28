import { getAllPages } from "lib/getAllPages";
import { getMenuByName } from "lib/getMenuByName";
import { getPageData } from "lib/getPageData";
import React from "react";
import blocksHandler from "utils/blocks";
import { getOptions } from "lib/getOptions";
import Layout from "@/components/Layout";

export default function Page({ components, seo, header, footer, options }: any) {
    const seoIndex = process.env.NEXT_PUBLIC_ENV_VERSION === "preview";

    return (
        <Layout seo={seo} seoIndex={seoIndex} header={header} footer={footer} options={options}>
            {blocksHandler(components.course?.blocks, components?.course.courseInformations)}
        </Layout>
    );
}

export async function getStaticProps({ params: { slug } }: any) {
    const elements = await getPageData(slug, "course");
    const header = await getMenuByName("Main");
    const footer = await getMenuByName("Footer");
    const options = await getOptions();

    if (!elements.course) return { notFound: true, props: {} };

    return {
        props: {
            components: elements,
            seo: elements.course.seo,
            header: header.nodes,
            footer: footer.nodes,
            options: options.myOptionsPage.optionsPage,
        },
        revalidate: 60,
    };
}

export async function getStaticPaths() {
    const params = await getAllPages("courses");

    return {
        paths: params,
        fallback: "blocking",
    };
}
