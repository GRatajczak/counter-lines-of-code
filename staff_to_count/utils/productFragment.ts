const fragment = `
{
      product(idType: SLUG, id: "test") {
        name
        slug
        sku
        totalSales
        type
        ... on SimpleProduct {
          id
          name
          price
        }
      }
    }
    
`;
export default fragment;
