import { useState, useCallback } from 'react';
import axios from 'axios';

export function useApi() {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    const execute = useCallback(async (method, url, data = null) => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await axios({ method, url, data });
            setIsLoading(false);
            return { data: response.data, error: null };
        } catch (err) {
            setIsLoading(false);
            const errorMessage = err.response?.data?.message || err.message || 'An error occurred';
            setError(errorMessage);
            return { data: null, error: err.response?.data || errorMessage };
        }
    }, []);

    return { execute, isLoading, error };
}
