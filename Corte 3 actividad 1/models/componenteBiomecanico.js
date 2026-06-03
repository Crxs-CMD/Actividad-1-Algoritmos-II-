class ComponenteBiomecanico extends ComponenteCuerpo {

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

        this.tipo = "Biomecanico";

    }

    activarMecanismo() {

        return `
Sistema biomecánico activado.
Potencia física aumentada.
`;

    }

}