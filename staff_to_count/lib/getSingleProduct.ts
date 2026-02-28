import { fetchAPI } from "./fetchAPI";
import seo from "utils/seo";
export const getSingleProduct = async (slug: string) => {
    const query = `
    {
      product(idType: SLUG, id: "${slug}") {
        databaseId
        name
        slug
        description
        productFaq {
          titlefaq
          questions {
            question {
              answer
              title
            }
          }
        }
        author {
          author {
            ... on Author {
              title
              content
              featuredImage {
                node {
                  altText
                  sourceUrl
                }
              }
            }
          }
        }
        bigProductImage{
          image{
            altText
            sourceUrl
          }
        }
        productCategories {
          edges {
            node {
              name
            }
          }
        }
        image {
          altText
          sourceUrl
        }
        ... on SimpleProduct {
        ${seo}
          galleryImages {
            edges {
              node {
                altText
                sourceUrl
              }
            }
          }

          salePrice
          shortDescription
          weight
          width
          regularPrice
          height
          length
          status
          stockQuantity
        }
        ... on VariableProduct {
          ${seo}
          galleryImages {
            edges {
              node {
                altText
                sourceUrl
              }
            }
          }
          stockQuantity
          variations{
            edges{
              node{
                name
                price
                stockQuantity
                onSale
                salePrice
                regularPrice
                databaseId
                weight
                width
                length
                height
              }
            }
          }
        }
      }
    }
    
    `;

    const elements = await fetchAPI(query);

    return elements;
};
