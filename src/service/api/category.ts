import $api from "../api"


export const fetchBigCategory = async () => {
    const { data } = await $api
        .get("/big/all");

    return data;
}


export const fetchCategory = async ( idBigCategory: string)  => {
    const { data } = await $api
        .get(`/big/get_category/${idBigCategory}`);

    return data;
}