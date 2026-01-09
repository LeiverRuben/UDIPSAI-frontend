import React, { useEffect, useState } from "react";
import { Trash2, RefreshCw, Plus, FileText, Gamepad2, UploadCloud } from "lucide-react";
import Swal from "sweetalert2";

import PageMeta from "../../components/common/PageMeta";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import ComponentCard from "../../components/common/ComponentCard";
import Button from "../../components/ui/button/Button";
import { Recurso, recursosService } from "../../services/recursos";

export default function UploadResources() {
    const [recursos, setRecursos] = useState<Recurso[]>([]);
    const [loading, setLoading] = useState(true);

    // Modal State (using simple state for now or SweetAlert as per request? 
    // The user code used SweetAlert, so I will stick to SweetAlert for specific actions 
    // but maybe build a nice UI for the main form if I want it to look "integrated".
    // Actually, the user's HTML used a "header" with a button that triggers Swal.
    // I will implement a proper React UI for the list, and maybe use a Modal or just a Form for adding.)

    // Let's use a nice Modal for adding, or just Swal to match the "feel" requested?
    // User asked for "hazlo" on the provided code which heavily used Swal.
    // I will use Swal for the "Add" and "Replace" flows to keep it close to their request,
    // but render the table in React.

    useEffect(() => {
        loadResources();
    }, []);

    const loadResources = async () => {
        setLoading(true);
        try {
            const data = await recursosService.getRecursos();
            setRecursos(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubir = async () => {
        const { value: formValues } = await Swal.fire({
            title: "Subir Nuevo Recurso",
            html: `
        <div class="flex flex-col gap-3 text-left">
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Título</label>
                <input id="swal-titulo" class="swal2-input !m-0 !w-full" placeholder="Ej: Test de Ansiedad">
            </div>
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Descripción</label>
                <input id="swal-desc" class="swal2-input !m-0 !w-full" placeholder="Descripción breve">
            </div>
             <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Tipo</label>
                <select id="swal-tipo" class="swal2-select !m-0 !w-full">
                    <option value="test">Test (.exe/.pdf)</option>
                    <option value="juego">Juego (.zip)</option>
                </select>
            </div>
            <div>
                 <label class="block text-sm font-medium text-gray-700 mb-1">Archivo</label>
                 <input type="file" id="swal-archivo" class="swal2-file !m-0 !w-full">
            </div>
        </div>
      `,
            focusConfirm: false,
            showCancelButton: true,
            confirmButtonText: "Subir",
            confirmButtonColor: "#E30613",
            cancelButtonText: "Cancelar",
            preConfirm: () => {
                return {
                    titulo: (document.getElementById("swal-titulo") as HTMLInputElement)
                        .value,
                    descripcion: (document.getElementById("swal-desc") as HTMLInputElement)
                        .value,
                    tipo: (document.getElementById("swal-tipo") as HTMLSelectElement)
                        .value,
                    archivo: (document.getElementById("swal-archivo") as HTMLInputElement)
                        .files?.[0],
                };
            },
            customClass: {
                popup: 'rounded-xl',
                confirmButton: 'rounded-lg px-4 py-2',
                cancelButton: 'rounded-lg px-4 py-2'
            }
        });

        if (formValues) {
            if (!formValues.titulo || !formValues.archivo) {
                return Swal.fire("Error", "Faltan datos obligatorios", "error");
            }

            const formData = new FormData();
            formData.append("titulo", formValues.titulo);
            formData.append("descripcion", formValues.descripcion);
            formData.append("tipo", formValues.tipo);
            formData.append("archivo", formValues.archivo);

            // Loading
            Swal.fire({
                title: "Subiendo...",
                didOpen: () => Swal.showLoading(),
            });

            try {
                await recursosService.subirRecurso(formData);
                Swal.fire({
                    icon: "success",
                    title: "Éxito",
                    text: "Archivo subido correctamente",
                    confirmButtonColor: "#E30613",
                });
                loadResources();
            } catch (e) {
                Swal.fire({
                    icon: "error",
                    title: "Error",
                    text: "No se pudo subir el archivo",
                    confirmButtonColor: "#E30613",
                });
            }
        }
    };

    const handleEliminar = (id: number) => {
        Swal.fire({
            title: "¿Eliminar archivo?",
            text: "Esta acción no se puede deshacer",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#d33",
            cancelButtonColor: "#333",
            confirmButtonText: "Sí, borrar",
            cancelButtonText: "Cancelar",
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    await recursosService.eliminarRecurso(id);
                    Swal.fire({
                        icon: "success",
                        title: "Eliminado",
                        confirmButtonColor: "#E30613",
                    });
                    loadResources();
                } catch (e) {
                    Swal.fire("Error", "No se pudo eliminar", "error");
                }
            }
        });
    };

    const handleReemplazar = async (recurso: Recurso) => {
        const { value: archivo } = await Swal.fire({
            title: `Reemplazar archivo de: ${recurso.titulo}`,
            text: 'El archivo anterior será eliminado. Sube la nueva versión.',
            input: 'file',
            inputAttributes: {
                'accept': '.zip,.exe,.pdf',
                'aria-label': 'Subir nuevo archivo'
            },
            showCancelButton: true,
            confirmButtonText: 'Sustituir',
            confirmButtonColor: '#E30613',
            cancelButtonColor: '#333'
        });

        if (archivo) {
            Swal.fire({ title: 'Sustituyendo...', didOpen: () => { Swal.showLoading() } });

            const formData = new FormData();
            formData.append('archivo', archivo);

            try {
                await recursosService.reemplazarArchivo(recurso.id, formData);
                // For mock, we might need to manually update text if we rely on LS only,
                // but assuming service handles it.
                Swal.fire('Reemplazado', `El archivo ha sido actualizado.`, 'success');
                loadResources();
            } catch (e) { Swal.fire('Error', 'Fallo de conexión', 'error'); }
        }
    }

    return (
        <>
            <PageMeta
                title="Gestión de Recursos | UDIPSAI"
                description="Panel para subir y gestionar recursos de juegos y tests"
            />
            <PageBreadcrumb pageTitle="Gestor de Archivos" />

            {/* Header Section */}
            <div className="flex flex-col sm:flex-row items-center justify-between bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border-l-4 border-brand-500 mb-6 transition-all">
                <div className="flex items-center gap-4 mb-4 sm:mb-0">
                    <div className="p-3 bg-brand-50 dark:bg-brand-900/20 rounded-full text-brand-500">
                        <UploadCloud size={32} />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-gray-800 dark:text-white">
                            Gestor de Archivos
                        </h2>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            Sube y actualiza los recursos del sistema
                        </p>
                    </div>
                </div>
                <Button onClick={handleSubir} className="flex items-center gap-2">
                    <Plus size={18} />
                    Subir Archivo
                </Button>
            </div>

            {/* Table Section */}
            <ComponentCard title="Recursos Disponibles">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                        <thead className="bg-gray-50 dark:bg-gray-800">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-semibold text-brand-500 uppercase tracking-wider">
                                    Nombre
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-semibold text-brand-500 uppercase tracking-wider">
                                    Descripción
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-semibold text-brand-500 uppercase tracking-wider">
                                    Tipo
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-semibold text-brand-500 uppercase tracking-wider">
                                    Archivo
                                </th>
                                <th className="px-6 py-3 text-right text-xs font-semibold text-brand-500 uppercase tracking-wider">
                                    Acciones
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-800">
                            {loading ? (
                                <tr>
                                    <td colSpan={5} className="px-6 py-4 text-center text-gray-500">
                                        Cargando recursos...
                                    </td>
                                </tr>
                            ) : recursos.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="px-6 py-10 text-center text-gray-500">
                                        <div className="flex flex-col items-center justify-center gap-2">
                                            <FileText size={40} className="text-gray-300" />
                                            <p>No hay archivos subidos aún.</p>
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                recursos.map((r) => (
                                    <tr key={r.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="font-semibold text-gray-900 dark:text-white">
                                                {r.titulo}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="text-sm text-gray-500 dark:text-gray-400 max-w-xs truncate" title={r.descripcion}>
                                                {r.descripcion || "N/A"}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span
                                                className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium ${r.tipo === "test"
                                                    ? "bg-teal-100 text-teal-800 dark:bg-teal-900/30 dark:text-teal-400"
                                                    : "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400"
                                                    }`}
                                            >
                                                {r.tipo === "test" ? <FileText size={12} className="mr-1" /> : <Gamepad2 size={12} className="mr-1" />}
                                                {r.tipo.toUpperCase()}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="text-sm text-brand-500 font-medium truncate max-w-[200px] block" title={r.archivo}>
                                                {r.archivo}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <div className="flex items-center justify-end gap-2">
                                                <button
                                                    onClick={() => handleReemplazar(r)}
                                                    className="p-2 text-gray-400 hover:text-brand-500 hover:bg-brand-50 dark:hover:bg-brand-900/20 rounded-full transition-colors"
                                                    title="Reemplazar Archivo"
                                                >
                                                    <RefreshCw size={16} />
                                                </button>
                                                <button
                                                    onClick={() => handleEliminar(r.id)}
                                                    className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full transition-colors"
                                                    title="Eliminar"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </ComponentCard>
        </>
    );
}
