import { fetchAPI } from "./fetchAPI";

export const getProducts = async () => {
    const query = `
    {
      products(first: 1000) {
        edges {
          node {
            slug
            menuOrder
          }
        }
      }
    }
    
    `;

    const elements = await fetchAPI(query);

    return elements;
};
