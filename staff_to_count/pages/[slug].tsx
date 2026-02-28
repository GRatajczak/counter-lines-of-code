import Footer from "@/components/Global/Footer";
import Header from "@/components/Global/Header";
import { getAllPages } from "lib/getAllPages";
import { getMenuByName } from "lib/getMenuByName";
import { getPageData } from "lib/getPageData";
import { NextSeo } from "next-seo";
import React from "react";
import blocksHandler from "utils/blocks";
import { getOptions } from "lib/getOptions";
import Layout from "@/components/Layout";

export default function Page({ components, seo, header, footer, options }: any) {
    return (
        <Layout seo={seo} seoIndex={false} header={header} footer={footer} options={options}>
            {blocksHandler(components.page?.blocks, {}, options)}
        </Layout>
    );
}

export async function getStaticProps({ params: { slug } }: any) {
    const elements = await getPageData(slug, "page");
    const header = await getMenuByName("Main");
    const footer = await getMenuByName("Footer");
    const options = await getOptions();

    if (!elements.page) return { notFound: true, props: {} };

    return {
        props: {
            components: elements,
            seo: elements.page.seo,
            header: header.nodes,
            footer: footer.nodes,
            options: options.myOptionsPage.optionsPage,
        },
        revalidate: 60,
    };
}

export async function getStaticPaths() {
    const params = await getAllPages("pages");

    return {
        paths: params,
        fallback: "blocking",
    };
}
