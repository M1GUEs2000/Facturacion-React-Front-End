    import { useCallback } from "react";

    import { useConfirm } from "../components/notifications/useConfirm";
    import { useNotification } from "../components/notifications/useNotification";
    import { useParametrosFacturas } from "../modulos/Configuracion/useParametros"; // ajusta la ruta real

    export const useValidarAmbienteProduccion = () => {
    const { confirm } = useConfirm();
    const { error: showError } = useNotification();

    const {
        esProduccion,
        cambiarAProduccion
    } = useParametrosFacturas(); // ajusta según donde tengas esos hooks

    const asegurarProduccion = useCallback(async (nombre: string) => {
        try {
        const resAmbiente: any = await esProduccion(nombre);

        if (!resAmbiente?.exito) {
            return false;
        }

        const estaEnProduccion =
            resAmbiente?.modelo === true ||
            resAmbiente?.data === true ||
            resAmbiente?.esProduccion === true;

        if (estaEnProduccion) {
            return true;
        }

        const ok = await confirm({
            title: "Usted está en pruebas",
            text: "¿Quiere cambiar a producción?",
            icon: "warning",
            confirmText: "Sí, cambiar",
            cancelText: "No"
        });

        if (!ok) {
            return true;
        }

        const resCambio: any = await cambiarAProduccion(nombre);

        if (!resCambio?.exito) {
            return false;
        }

        return false;
        } catch (err: any) {
        showError(err?.message || "Error validando el ambiente.");
        return false;
        }
    }, [esProduccion, cambiarAProduccion, confirm, showError]);

    return {
        asegurarProduccion
    };
    };