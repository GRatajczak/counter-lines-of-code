import { fetchAPI } from "./fetchAPI";

const getProductCategories = async () => {
    const query = `
    {
      productCategories(first: 1000) {
        edges {
          node {
            name
            menuOrder
          }
        }
      }
    }
    
      `;

    const response = await fetchAPI(query);
    return response;
};

export default getProductCategories;
