import axios, { AxiosError } from "axios";

import baseUrl from "./baseUrl";
import { updateToken } from "./api/user";

const $api = axios.create({
    baseURL: baseUrl
});


var isRefreshing: boolean = false;
var failedQueue: any[] = [];


const processQueue = (error: Error | null, token = null) => {
    failedQueue.forEach((prom) => {
        if (error) {
          prom.reject(error);
        } else {
          prom.resolve(token);
        }
      });
    
      failedQueue = [];
}


$api.interceptors.request.use(
    (config) => {
        if (JSON.parse(sessionStorage.getItem("authUser") as string)?.accessToken) {
            config.headers.Authorization = `Bearer ${JSON.parse(sessionStorage.getItem("authUser") as string).accessToken}`;
        }

        return config;
    }
);


$api.interceptors.response.use(
    (config) => config,
    (err: AxiosError) => {
        const config = err.config;

        if (
            err && 
            config &&
            err.status == 401 &&
            config.url !== "/auth/add" &&
            sessionStorage.getItem("authUser") &&
            JSON.parse(sessionStorage.getItem("authUser") as string).refreshToken
        ) {
            if (!isRefreshing) {
                const auth = JSON.parse(sessionStorage.getItem("authUser") as string);

                isRefreshing = true;


                try {
                    const authUser: any = updateToken(auth.refreshToken);
                    
                    if (authUser && authUser.accessToken) {
                        sessionStorage.setItem("authUser", JSON.stringify(authUser));
                    }
    
                    return $api(config);
                } catch ( _error: any ) {
                    processQueue(_error, null);
                    localStorage.removeItem("authUser");
                    return Promise.reject(_error);
                } finally {
                    isRefreshing = false;
                }
            }


            return new Promise((resolve, reject) => {
                failedQueue.push({
                  resolve: (token: string) => {
                    config.headers.Authorization = `${token}`;
                    resolve($api(config));
                  },
                  reject: (error: Error) => {
                    reject(error);
                  },
                });
              });
        }

        return Promise.reject(err);
    }
)


export default $api;