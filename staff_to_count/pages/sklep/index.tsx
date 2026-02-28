import Footer from "@/components/Global/Footer";
import Header from "@/components/Global/Header";
import Products from "blocks/Products";
import { getMenuByName } from "lib/getMenuByName";
import { getPageData } from "lib/getPageData";
import getShopProducts from "lib/getShopProducts";
import { NextSeo } from "next-seo";
import React from "react";
import blocksHandler from "utils/blocks";
import getProductCategories from "lib/getProductCategories";
import ProductCategories from "blocks/ProductCategories";
import Pagination from "@/components/Pagination";
import { getOptions } from "lib/getOptions";
import Layout from "@/components/Layout";

export default function Page({
    components,
    seo,
    header,
    footer,
    products,
    categories,
    options,
}: any) {
    const [filtredProducts, setFiltredProducts] = React.useState<any>(null);
    const seoIndex = process.env.NEXT_PUBLIC_ENV_VERSION === "preview";

    return (
        <Layout seo={seo} seoIndex={seoIndex} header={header} footer={footer} options={options}>
            {blocksHandler(components.page?.blocks)}
            <ProductCategories setFiltredProducts={setFiltredProducts} categories={categories} />
            <Products products={filtredProducts ? filtredProducts : products.edges} />
            {/* <Pagination /> */}
        </Layout>
    );
}

export async function getStaticProps() {
    const elements = await getPageData("sklep", "page");
    const header = await getMenuByName("Main");
    const footer = await getMenuByName("Footer");
    const products = await getShopProducts();
    const categories = await getProductCategories();
    const options = await getOptions();

    if (!elements.page) return { notFound: true, props: {} };
    return {
        props: {
            components: elements,
            seo: elements.page.seo,
            header: header.nodes,
            footer: footer.nodes,
            products: products.products,
            categories: categories.productCategories,
            options: options.myOptionsPage.optionsPage,
        },
        revalidate: 1,
    };
}
