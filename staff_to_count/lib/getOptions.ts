import { fetchAPI } from "./fetchAPI";

export const getOptions = async () => {
    const query = `{
      myOptionsPage {
        optionsPage {
          email
          facebook
          instagram
          telefon
          instagramimages {
            image {
              altText
              sourceUrl
            }
          }
        }
      }
    }
    `;

    const elements = await fetchAPI(query);

    return elements;
};
