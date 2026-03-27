import { useState, useEffect, useCallback } from "react";
import api from "../../../api";

export function useFetchMachines() {
    const [machines, setMachines] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchMachines = useCallback(async (signal) => {
        try {
            const response = await api.get("api/v1/machines/get-machines", { signal });
            setMachines(Array.isArray(response.data) ? response.data : []);
            setError(null);
        } catch (err) {
            // Abort errors are expected on unmount
            if (err.name === "CanceledError" || err.name === "AbortError") return;
            setError("Error al conectar con el servidor");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        const controller = new AbortController();
        setLoading(true);
        fetchMachines(controller.signal);
        return () => controller.abort();
    }, [fetchMachines]);

    return { machines, loading, error, fetchMachines };
}
