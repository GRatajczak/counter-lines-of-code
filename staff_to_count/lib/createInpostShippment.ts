const inpostLink: any = process.env.NEXT_PUBLIC_INPOST_URL;
const organizationId = process.env.NEXT_PUBLIC_INPOST_ID;
const inpostKey = process.env.NEXT_PUBLIC_INPOST_KEY;

export const createInpostShipments = async (sessionId: string, items: any, req: any) => {
    await fetch(`${inpostLink}/v1/organizations/${organizationId}/shipments`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + inpostKey,
        },
        body: JSON.stringify({
            service: "inpost_locker_standard",
            sending_method: "parcel_locker",
            reference: `${sessionId}`,
            custom_attributes: {
                dropoff_point: null,
                sending_method: "parcel_locker",
                target_point: req.body.data.inpost.split(", ")[0],
            },
            parcels: items.map((item: any) => ({
                id: item.productId,
                template: "small",
                tracking_number: null,
                is_non_standard: false,
            })),
            receiver: {
                first_name: req.body.data.firstName,
                last_name: req.body.data.lastName,
                email: req.body.data.email,
                phone: req.body.data.phone,
            },
        }),
    })
        .then((res) => res.json())
        .then((json) => console.log(json));
};
