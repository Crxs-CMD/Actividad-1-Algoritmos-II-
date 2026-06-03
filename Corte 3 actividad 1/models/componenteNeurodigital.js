class ComponenteNeurodigital extends ComponenteCuerpo {

    constructor(
        nombre,
        categoria,
        rareza,
        costoHumanidad,
        poder
    ) {

        super(
            nombre,
            categoria,
            rareza,
            costoHumanidad,
            poder
        );

        this.tipo = "Neurodigital";

    }

    activarMecanismo() {

        return `
Interfaz neuronal iniciada.
Procesamiento digital optimizado.
`;

    }

}