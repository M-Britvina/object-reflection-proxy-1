export default function orderByProps(obj, keysOrder) {
    const result = [];

    const keys = [...keysOrder, ...Object.keys(obj).filter(key => !keysOrder.includes(key)).sort()];

    for (const key of keys) {
        if (key in obj) {
            result.push({key, "value": obj[key]});
        }
    }

    return result;
}
