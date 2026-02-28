const getFloatVal = (price: any) => {
    const priceValue = price;
    if (typeof price === "string") {
        let floatVal: string = priceValue.match(/\d+[.]\d+/g)[0];
        return floatVal !== null ? parseFloat(parseFloat(floatVal).toFixed(2)) : "";
    } else {
        return parseFloat(parseFloat(priceValue).toFixed(2));
    }
};

export default getFloatVal;
