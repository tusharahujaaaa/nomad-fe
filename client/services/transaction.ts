import api from "./api";

export const getTransactions = () => {
    return api.get("/transactions");
};

export const createTxn = (data: any) => {
    return api.post("/transactions", data);
}

export const updateTxn = (id: string, data: any) => {
    return api.put(`/transactions/${id}`, data);
}

export const deleteTxn = (id: string) => {
    return api.delete(`/transactions/${id}`);
}