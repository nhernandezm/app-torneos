export interface ButtonAccion {
    label: string;              // Texto del botón
    icon?: string;              // (opcional) Ícono si usas librerías tipo Bootstrap o FontAwesome
    class?: string;             // Estilos CSS, ejemplo "btn btn-success"
    callback: (data: any) => void;  // Función a ejecutar
}