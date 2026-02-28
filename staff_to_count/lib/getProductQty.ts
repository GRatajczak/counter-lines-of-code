import { fetchAPI } from "./fetchAPI";

const getProductQty = async (id: string) => {
    const query = `{
            product(id: ${id}, idType: DATABASE_ID) {
              ... on SimpleProduct{
                stockQuantity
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
      `;

    const resp = await fetchAPI(query);

    return resp.product;
};

export default getProductQty;
