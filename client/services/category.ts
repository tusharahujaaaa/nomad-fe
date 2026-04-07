import api from "./api";

export const addCategory = (category: any) => {
    return api.post("/categories", category);
};

export const getCategory = (type: string = "") => {
    return api.get(`/categories?type=${type}`);
}

export const editCategory = (id: string, category: any) => {
    return api.put(`/categories/:${id}`, category);
}