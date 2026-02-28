const GetPoints = async (req: any, res: any) => {
    const inpostLink: any = process.env.NEXT_PUBLIC_INPOST_URL;
    const inpostKey = process.env.NEXT_PUBLIC_INPOST_KEY;

    try {
        const points = await fetch(
            `${inpostLink}/v1/points?city=${req.body.city}&fields=name,type,address&per_page=500&type=parcel_locker`,
            {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: "Bearer " + inpostKey,
                },
            }
        );
        const data = await points.json();

        res.status(200).json({ items: data.items });
    } catch (error) {
        console.log(error, "error");

        res.status(400).json({ items: [] });
    }
};

export default GetPoints;
