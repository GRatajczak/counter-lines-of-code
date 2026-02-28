import fragment from "utils/fragments";
import seo from "utils/seo";
import { fetchAPI } from "./fetchAPI";

export const getPageData = async (slug: string, type: string) => {
    const query = `
      {
        ${type}(id: "${slug}", idType: ${"URI"}) {
          id
          title
          slug
          ${
              type === "course"
                  ? `courseInformations {
            people {
                  max
                  min
            }
            place
            price
            dates {
              date
              datetwo
            }
          }`
                  : ""
          }
          ${fragment}
          ${seo}
        }
      }
    `;

    const elements = await fetchAPI(query, {
        variables: {
            id: slug,
            idType: "URI",
        },
    });

    return elements;
};
