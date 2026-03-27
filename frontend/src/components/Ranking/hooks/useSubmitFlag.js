import { useState, useCallback } from "react";
import api from "../../../api";

export function useSubmitFlag(activeModal, machines, fetchMachines, closeModal) {
    const [formData, setFormData] = useState({ username: "", flag: "" });
    const [message, setMessage] = useState({ type: "", text: "" });
    const [submitting, setSubmitting] = useState(false);

    const resetForm = useCallback(() => {
        setFormData({ username: "", flag: "" });
        setMessage({ type: "", text: "" });
    }, []);

    const handleInputChange = useCallback((e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    }, []);

    const handleSubmitFlag = useCallback(async () => {
        if (!activeModal) return;

        const { username, flag } = formData;
        if (!username.trim() || !flag.trim()) {
            setMessage({ type: "error", text: "Usuario y flag son obligatorios" });
            return;
        }

        setSubmitting(true);
        try {
            // Resolve machine id: prefer explicit id, otherwise lookup by stored index
            const resolvedMachineId =
                activeModal.machineId ??
                (typeof activeModal.idx === "number"
                    ? machines[activeModal.idx]?.machine_id ?? machines[activeModal.idx]?.id
                    : null);

            await api.post("api/v1/rankings/submit-flag", {
                machine_id: resolvedMachineId,
                username: username,
                submit_flag: flag,
            });

            setMessage({
                type: "success",
                text: `¡Puesto #${activeModal.position} ocupado!`,
            });

            setTimeout(() => {
                closeModal();
                resetForm();
                fetchMachines();
            }, 1200);
        } catch (err) {
            const status = err?.response?.status;
            const detail = err?.response?.data?.detail;

            console.error("[Ranking] Flag submit error:", { status, detail });

            // Mapeo selectivo de errores seguros
            let userMessage =
                "La flag no es correcta o hubo un problema. Intenta de nuevo.";

            if (status === 400 && detail?.includes("Incorrect flag")) {
                userMessage = " La flag no es correcta";
            } else if (status === 409 && detail?.includes("already submitted")) {
                userMessage = " Ya habías enviado una flag para esta máquina";
            } else if (status === 409 && detail?.includes("parabras")) {
                userMessage = " El usuario contiene palabras no permitidas";
            }

            setMessage({ type: "error", text: userMessage });
        } finally {
            setSubmitting(false);
        }
    }, [activeModal, formData, machines, fetchMachines, closeModal, resetForm]);

    return {
        formData,
        setFormData,
        message,
        setMessage,
        submitting,
        handleInputChange,
        handleSubmitFlag,
        resetForm,
    };
}
