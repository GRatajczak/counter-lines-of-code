import React, { useEffect } from "react";
import { getProducts } from "lib/getProducts";
import ProductHero from "blocks/ProductHero";
import { getMenuByName } from "lib/getMenuByName";
import Header from "@/components/Global/Header";
import { NextSeo } from "next-seo";
import Footer from "@/components/Global/Footer";
import { getSingleProduct } from "lib/getSingleProduct";
import ProductShortDescription from "blocks/ProductShortDescription";
import ProductImageSlider from "blocks/ProductImageSlider";
import ImageComponent from "blocks/Image";
import ProductAuthor from "blocks/ProductAuthor";
import FAQ from "blocks/FAQ";
import { getOptions } from "lib/getOptions";
import Head from "next/head";
import Layout from "@/components/Layout";

const Product = ({ header, seo, footer, product, options }: any) => {
    const [productInfo, setProductInfo] = React.useState(null);
    const [seoPrice, setSeoPrice] = React.useState(product?.regularPrice?.replace("zł", ""));
    const seoIndex = process.env.NEXT_PUBLIC_ENV_VERSION === "preview";
    useEffect(() => {
        setSeoPrice(product?.regularPrice?.replace("zł", ""));
    }, []);

    return (
        <Layout seo={seo} seoIndex={seoIndex} header={header} footer={footer} options={options}>
            <Head>
                <meta property="product:price:amount" content={seoPrice} />
                <meta property="product:price:currency" content="PLN" />
            </Head>
            <ProductHero product={product} setProductInfo={setProductInfo} />
            {product.shortDescription && (
                <ProductShortDescription content={product.shortDescription} />
            )}
            {product.galleryImages && (
                <ProductImageSlider
                    images={product.galleryImages}
                    content={product}
                    productInfo={productInfo}
                />
            )}
            {product.bigProductImage.image && (
                <ImageComponent image={product.bigProductImage.image} />
            )}
            {product?.productFaq?.questions && (
                <FAQ
                    noPadding
                    headingOnLeft
                    biggerMaxWidth
                    backgroundimage={null}
                    title={product.productFaq.titlefaq}
                    questions={product.productFaq.questions}
                />
            )}
            {product.author.author && <ProductAuthor author={product.author} />}
        </Layout>
    );
};

export async function getStaticPaths() {
    const products = await getProducts();

    const paths = products.products.edges.map(({ node }: any) => ({ params: { slug: node.slug } }));

    return { paths, fallback: "blocking" };
}

export async function getStaticProps({ params: { slug } }: any) {
    const header = await getMenuByName("Main");
    const footer = await getMenuByName("Footer");
    const product = await getSingleProduct(slug);
    const options = await getOptions();

    if (!product.product) return { notFound: true, props: {} };
    return {
        props: {
            product: product.product,
            seo: product.product.seo,
            header: header.nodes,
            footer: footer.nodes,
            options: options.myOptionsPage.optionsPage,
        },
        revalidate: 1,
    };
}

export default Product;
