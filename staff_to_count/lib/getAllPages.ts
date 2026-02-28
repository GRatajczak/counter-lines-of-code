import { fetchAPI } from "lib/fetchAPI";

export const getAllPages = async (type: string) => {
    const query = `
    {   
      ${type} {
        edges {
          node {
            slug
          }
        }
      }
    }
    `;

    const response = await fetchAPI(query);
    const params = response[type]?.edges.map((el: any) => {
        return { params: { slug: el.node.slug } };
    });
    const filtredParams = params.filter(
        (param: any) =>
            param.params.slug !== "sklep" &&
            param.params.slug !== "podsumowanie" &&
            param.params.slug !== "dzieki-za-zamowienie"
    );

    return filtredParams;
};
