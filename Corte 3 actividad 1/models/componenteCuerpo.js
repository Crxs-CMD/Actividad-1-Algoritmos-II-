class ComponenteCuerpo {

    #nombre;
    #categoria;
    #rareza;
    #costoHumanidad;
    #poder;

    constructor(
        nombre,
        categoria,
        rareza,
        costoHumanidad,
        poder
    ) {

        this.#nombre = nombre;
        this.#categoria = categoria;
        this.#rareza = rareza;
        this.#costoHumanidad = parseInt(costoHumanidad);
        this.#poder = parseInt(poder);

    }

    getNombre() {
        return this.#nombre;
    }

    getCategoria() {
        return this.#categoria;
    }

    getRareza() {
        return this.#rareza;
    }

    getCostoHumanidad() {
        return this.#costoHumanidad;
    }

    getPoder() {
        return this.#poder;
    }

    activarMecanismo() {

        throw new Error(
            "Método activarMecanismo() debe implementarse en la subclase"
        );

    }

}