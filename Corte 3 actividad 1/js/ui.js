const UI = {

    actualizarPantalla: function (gestor) {

        // Barra de humanidad
        document.getElementById('humanity-text').innerText =
            `HUMANITY [Bar: ${gestor.humanidadActual}/${gestor.humanidadMaxima}]`;

        document.getElementById('humanity-fill').style.width =
            `${gestor.humanidadActual}%`;

        // Lista de implantes instalados
        document.getElementById('installed-list').innerText =
            gestor.obtenerListaInstalados();

        // Actualizar slots visuales
        this.actualizarEtiqueta(
            'lbl-head',
            'HEAD',
            gestor.slots.HEAD
        );

        this.actualizarEtiqueta(
            'lbl-torso',
            'TORSO',
            gestor.slots.TORSO
        );

        this.actualizarEtiqueta(
            'lbl-left-arm',
            'LEFT ARM',
            gestor.slots.LEFT_ARM
        );

        this.actualizarEtiqueta(
            'lbl-right-arm',
            'RIGHT ARM',
            gestor.slots.RIGHT_ARM
        );

        this.actualizarEtiqueta(
            'lbl-legs',
            'LEGS',
            gestor.slots.LEGS
        );

    },

    actualizarEtiqueta: function (
        idElemento,
        nombreSlot,
        componente
    ) {

        const elemento =
            document.getElementById(
                idElemento
            );

        if (!elemento) return;

        if (componente) {

            let nombreMostrar;

            // Si es una clase con encapsulamiento
            if (
                typeof componente.getNombre
                === "function"
            ) {

                nombreMostrar =
                    componente.getNombre();

            } else {

                // Para los objetos iniciales
                nombreMostrar =
                    componente.nombre;

            }

            elemento.innerHTML =
                `${nombreSlot}<br>[EQUIPPED: ${nombreMostrar}]`;

        } else {

            elemento.innerHTML =
                `${nombreSlot}<br>[OPEN]`;

        }

    }

};