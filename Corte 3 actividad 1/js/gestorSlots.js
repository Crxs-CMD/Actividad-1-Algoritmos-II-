class GestorSlots {

    constructor() {

        this.slots = {

            HEAD: null,

            TORSO: {
                nombre: "CYBER_JACKET_L2",
                costoHumanidad: 6
            },

            LEFT_ARM: null,

            RIGHT_ARM: null,

            LEGS: {
                nombre: "CARGO_PANTS",
                costoHumanidad: 6
            },

            OS: null

        };

        this.humanidadMaxima = 100;
        this.humanidadActual = 88;

    }

    equiparComponente(
        componente,
        slotKey
    ) {

        if (
            this.slots[slotKey]
            !== undefined
        ) {

            this.slots[slotKey] =
                componente;

            this.recalcularHumanidad();

            return true;

        }

        return false;

    }

    recalcularHumanidad() {

        let costoTotal = 0;

        for (const slot in this.slots) {

            const componente =
                this.slots[slot];

            if (!componente) continue;

            // Para objetos de clase
            if (
                typeof componente.getCostoHumanidad
                === "function"
            ) {

                costoTotal +=
                    componente
                        .getCostoHumanidad();

            }

            // Para los objetos iniciales
            else {

                costoTotal +=
                    componente
                        .costoHumanidad;

            }

        }

        this.humanidadActual =
            this.humanidadMaxima
            - costoTotal;

        if (
            this.humanidadActual < 0
        ) {

            this.humanidadActual = 0;

        }

    }

    obtenerListaInstalados() {

        const instalados = [];

        for (const slot in this.slots) {

            const componente =
                this.slots[slot];

            if (!componente) continue;

            // Para las clases
            if (
                typeof componente.getNombre
                === "function"
            ) {

                instalados.push(
                    componente.getNombre()
                );

            }

            // Para los objetos iniciales
            else {

                instalados.push(
                    componente.nombre
                );

            }

        }

        return instalados.length > 0
            ? instalados.join(", ")
            : "NONE";

    }

}

// Instancia global
const gestorInventario =
    new GestorSlots();