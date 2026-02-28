export async function fetchAPI(query: string, { variables }: any = {}) {
    const headers = { "Content-Type": "application/json" };

    const res = await fetch(process.env.NEXT_PUBLIC_WORDPRESS_API_URL || "", {
        method: "POST",
        headers,
        body: JSON.stringify({
            query,
            variables,
        }),
    });

    const json = await res.json();

    if (json.errors) {
        console.log(json.errors[0]);
        // throw new Error();
    }

    return json.data;
}
