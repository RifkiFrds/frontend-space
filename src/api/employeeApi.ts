import api from "./api";

export const getEmployeeList = async () => {
    try {
        const response = await api.get('https://dummyjson.com/users',
        );
        if (!response) {
            throw new Error('Failed to fetch employee list');
        }
        return response.data.users;
    } catch (error) {
        console.error('Error fetching employee list:', error);
        throw error;
    }
};