import api from "./api";

export const signup = (data: {
    name: string;
    email: string;
    password: string;
}) => {
    return api.post("/auth/signup", data);
};

export const login = (data: {
    email: string;
    password: string;
}) => {
    return api.post("/auth/login", data);
};