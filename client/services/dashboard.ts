import api from "./api";

export const getDashboard = () => {
    return api.get("/dashboard");
};

export const getMonthlySummary = () => {
    return api.get("/monthly-summary");
};