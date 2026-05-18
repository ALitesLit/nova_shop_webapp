import $api from "../api";


export const fetchAllCards = async (numberPage: number, countItem: number) => {
    const { data } = await $api
        .get(`/card/all?countItem=${countItem}&numberPage=${numberPage}`);

    return data;
}


export const fetchCard = async ( itemId: string ) => {
    const { data } = await $api
        .get(`/card/${itemId}`);

    return data;
}


export const fetchSearchResult = async ( valueSearch?: string | null, sort: number, numberPage: number, countItem: number ) => {
    const { data } = await $api
        .get(
            `/search/${valueSearch}?countItem=${countItem}&numberPage=${numberPage}&sort=${sort}`
        );

    return data;
}


export const fetchCardsFavorute = async () => {
    const { data } = await $api
      .get("/action_card/favorite");

    return data;
}


export const addFavourite = async (idCard: string) => {
    const { data } = await $api
        .patch(`/action_card/favorite/${idCard}`);

    return data;
}


export const isFavourite = async (idCard: string) => {
    const { data } = await $api
        .get(`/action_card/favorite/${idCard}`);

    return data;
}