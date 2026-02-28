import { fetchAPI } from "lib/fetchAPI";

export const checkCoupon = async (code: string) => {
    const query = `
      {
            coupon(idType: CODE, id: "TSMVSADT") {
                  amount
                  dateExpiry
                  discountType
                  usageCount
            }
      }
      `;

    const response = await fetchAPI(query);

    return response.coupon;
};
