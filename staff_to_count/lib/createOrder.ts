import { fetchAPI } from "lib/fetchAPI";

export const createOrder = async (options: any, items: any) => {
    let itemsString = "";

    const {
        email,
        firstName,
        lastName,
        phone,
        fv,
        companyName,
        nip,
        address2,
        address,
        postCode,
        inpost,
        customerNote,
    } = options;
    items.forEach(
        (item: any) =>
            (itemsString += `{productId: ${item.productId}, ${
                item.variantId ? `variationId: ${item.variantId}` : ""
            } ,name: "${item.name}", total: "${Number(item.total)}" ,quantity: ${item.quantity}}`)
    );

    const query = `
    mutation {
      createOrder(
        input: {customerNote: "${customerNote}",paymentMethod: "",billing: { country: PL, email: "${email}", firstName: "${firstName}", lastName: "${lastName}", phone: "${phone}" ${
        fv
            ? `company: "${companyName} | NIP ${nip}", city: "${address2}",address1: "${address}", postcode: "${postCode}"`
            : ""
    } }, lineItems:[${itemsString}], shipping: {address1: "-", city: "${inpost}", country: PL, email: "${email}", firstName: "${firstName}", lastName: "${lastName}", phone: "${phone}", postcode: "Paczkomat", state: "-"}}
      ) {
        orderId
      }
    }

    `;

    const response = await fetchAPI(query);

    return response;
};
