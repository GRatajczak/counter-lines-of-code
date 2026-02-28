import type { NextPage } from "next";
import { getHome } from "lib/getHome";
import blocksHandler from "utils/blocks";
import { getMenuByName } from "lib/getMenuByName";
import { getOptions } from "lib/getOptions";
import Layout from "@/components/Layout";

const Home: NextPage = ({ seo, blocks, header, footer, options }: any) => {
    const seoIndex = process.env.NEXT_PUBLIC_ENV_VERSION === "preview";

    return (
        <>
            <Layout seo={seo} seoIndex={seoIndex} header={header} footer={footer} options={options}>
                {blocksHandler(blocks, {}, options)}
            </Layout>
        </>
    );
};

export async function getStaticProps() {
    const res = await getHome();
    const header = await getMenuByName("Main");
    const footer = await getMenuByName("Footer");
    const options = await getOptions();

    return {
        props: {
            seo: res.page.seo,
            blocks: res.page.blocks,
            header: header.nodes,
            footer: footer.nodes,
            options: options.myOptionsPage.optionsPage,
        },
        revalidate: 1,
    };
}

export default Home;
