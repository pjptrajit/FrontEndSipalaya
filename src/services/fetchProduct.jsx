export async function fetchProduct() {

    try {
        const res = await fetch("http://localhost:9000/product/viewProduct");
        const data = await res.json();

        if (!res.ok) {
            return data;
        }
        return data;


    } catch (error) {
        //console.log(error.message);
        return error.message;
    }
}