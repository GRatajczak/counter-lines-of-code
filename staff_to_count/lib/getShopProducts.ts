import { fetchAPI } from "./fetchAPI";

const getShopProducts = async (category: any = "") => {
    const query = `
      {
            products(first: 100 ${category ? `, where: {category: "${category}"}` : ""}) {
              edges {
                node {
                  menuOrder
                  name
                  ... on VariableProduct {
                    price
                    id
                    sku
                    slug
                    image {
                      altText
                      sourceUrl
                    }
                  }
                  ... on SimpleProduct {
                    price
                    id
                    sku
                    slug
                  }
                  image {
                    altText
                    sourceUrl
                  }
                }
              }
            }
          }
          
      `;

    const response = await fetchAPI(query);
    return response;
};

export default getShopProducts;
