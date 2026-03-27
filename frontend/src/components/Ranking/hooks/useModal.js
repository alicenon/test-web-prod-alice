import { useState, useCallback } from "react";

function getNextAvailablePosition(machine) {
    const rankings = Array.isArray(machine.rankings) ? machine.rankings : [];
    const available = rankings.find((r) => !r.username);
    return available ? available.position : null;
}

export function useModal(machines) {
    const [activeModal, setActiveModal] = useState(null);

    const openModal = useCallback(
        (machineKey) => {
            // machineKey can be an index (number) or an id (string)
            let machine;
            if (typeof machineKey === "number") {
                machine = machines[machineKey];
            } else {
                machine = machines.find(
                    (m) => m.machine_id === machineKey || m.id === machineKey,
                );
            }
            if (!machine) return;

            const next = getNextAvailablePosition(machine);
            if (!next) return;

            const realId = machine.machine_id ?? machine.id ?? null;
            setActiveModal({
                machineId: realId,
                position: next,
                idx: typeof machineKey === "number" ? machineKey : undefined,
            });
        },
        [machines],
    );

    const closeModal = useCallback(() => {
        setActiveModal(null);
    }, []);

    return {
        activeModal,
        openModal,
        closeModal,
        setActiveModal,
    };
}
