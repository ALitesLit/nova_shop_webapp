import $api from "../api";


export const fetchSellerInfo = async ( author: any ) => {
    const { data } = await $api
        .get(`/user/${author}`);

    return data;
}


export const fetchSellerLink = async ( sellerId: string ) => {
    const { data } = await $api
        .get(`/seller_link/${sellerId}`);

    return data;
}


export const fetchSellerCard = async ( seller: any ) => {
    const { data } = await $api
        .get(`/card/seller/${seller}`);

    return data;
}