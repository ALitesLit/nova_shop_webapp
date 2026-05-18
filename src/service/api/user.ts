import { AuthUser } from "../../types/AuthUser";

import $api from "../api";


export const authUser = async (req: AuthUser) => {
    const data = await $api
        .post(
            "auth/add",
            req
        );

    return data.data;
}


export const getAuthUser = async () => {
    const { data } = await $api
        .get("auth/get");

    return data;
}


export const updateToken = async (refreshToken: string) => {
    const { data } = await $api 
        .post("auth/token", {
            "refreshToken": refreshToken
        });

    return data;
}