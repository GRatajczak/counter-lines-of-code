import { fetchAPI } from "./fetchAPI";

const getProductsQty = async (slugs: string) => {
    const query = `{
      products(first: 100, where: {slugIn: [${slugs}]}) {
        edges {
          node {
            ... on SimpleProduct {
              stockQuantity
              databaseId

            }
            ... on VariableProduct {
              variations {
                edges {
                  node {
                    name
                    databaseId
                    stockQuantity
                  }
                }
              }
            }
          }
        }
      }
    }
      `;

    const resp = await fetchAPI(query);

    return resp.products;
};

export default getProductsQty;
