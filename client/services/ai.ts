import api from "./api";

export const getAiInsights = () => {
    return api.get("/ai/insights");
};
