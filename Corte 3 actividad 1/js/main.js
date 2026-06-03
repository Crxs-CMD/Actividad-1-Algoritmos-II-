document.addEventListener('DOMContentLoaded', () => {

    // Renderizado inicial
    UI.actualizarPantalla(gestorInventario);

    // Botón de configuración
    const btnConfigure =
        document.getElementById(
            'btn-configure'
        );

    btnConfigure.addEventListener(
        'click',
        () => {

            // Capturar datos
            const categoria =
                document.getElementById(
                    'sel-category'
                ).value;

            const nombre =
                document.getElementById(
                    'inp-name'
                ).value;

            const rareza =
                document.getElementById(
                    'sel-rarity'
                ).value;

            const costo =
                document.getElementById(
                    'inp-cost'
                ).value;

            const poder =
                document.getElementById(
                    'inp-power'
                ).value;

            let nuevoComponente;

            // Crear objeto según la categoría
            if (categoria === 'OS') {

                nuevoComponente =
                    new ComponenteNeurodigital(
                        nombre,
                        categoria,
                        rareza,
                        costo,
                        poder
                    );

            } else {

                nuevoComponente =
                    new ComponenteBiomecanico(
                        nombre,
                        categoria,
                        rareza,
                        costo,
                        poder
                    );

            }

            // Determinar slot
            let slotAsignar =
                categoria;

            if (categoria === 'ARMS') {

                if (
                    !gestorInventario.slots.LEFT_ARM
                ) {

                    slotAsignar =
                        'LEFT_ARM';

                } else {

                    slotAsignar =
                        'RIGHT_ARM';

                }

            }

            // Equipar componente
            gestorInventario.equiparComponente(
                nuevoComponente,
                slotAsignar
            );

            // POLIMORFISMO
            console.log(
                nuevoComponente
                    .activarMecanismo()
            );

            // Actualizar interfaz
            UI.actualizarPantalla(
                gestorInventario
            );

        }
    );

});