import api from "./api";

export const getSettings = () => {
    return api.get("/settings");
};

export const updateSettings = (data: { taxPercentage: number; savingsPercentage: number }) => {
    return api.post("/settings", data);
};
