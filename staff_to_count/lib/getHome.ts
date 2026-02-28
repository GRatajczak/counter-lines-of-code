import { fetchAPI } from "lib/fetchAPI";
import fragment from "utils/fragments";
import seo from "utils/seo";

export const getHome = async () => {
    const query = `{
            page(idType: URI, id: "home") {
                ${seo}
                ${fragment}
            }
        }
      `;

    const response = await fetchAPI(query);
    return response;
};
