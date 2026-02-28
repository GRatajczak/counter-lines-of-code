import { fetchAPI } from "lib/fetchAPI";

export const checkProductsQty = async (productsSlugs: string) => {
    const query = `
    {
      products(where: {slugIn: [${productsSlugs}]}) {
        edges {
          node {
            ... on SimpleProduct {
              stockQuantity
              databaseId
              slug
            }
            ... on VariableProduct {
              stockQuantity
              slug
              databaseId
              variations {
                  edges {
                    node {
                      databaseId
                      slug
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

    const response = await fetchAPI(query);

    return response?.products?.edges;
};
