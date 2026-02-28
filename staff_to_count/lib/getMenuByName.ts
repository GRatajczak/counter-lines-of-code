import { fetchAPI } from "./fetchAPI";

export async function getMenuByName(name: string) {
    const data = await fetchAPI(`
      {
        menu(id: "${name}", idType: NAME) {
            menuItems{
              nodes{
                label
                url
              }
            }
          }
      }`);

    if (data && data.menu) {
        return data.menu.menuItems;
    }
}
