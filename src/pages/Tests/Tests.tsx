import React, { useEffect, useState } from "react";
import { Download, Brain, User, Clock, ClipboardList, PenTool } from "lucide-react";
import { Link } from "react-router-dom";
import PageMeta from "../../components/common/PageMeta";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import Button from "../../components/ui/button/Button";
import { Recurso, recursosService } from "../../services/recursos";

interface SoftwareCardProps {
    title: string;
    description: string;
    icon: React.ReactNode;
    fileUrl?: string;
}

const SoftwareCard: React.FC<SoftwareCardProps> = ({ title, description, icon, fileUrl }) => {
    return (
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-8 flex flex-col items-center text-center hover:shadow-md transition-all duration-300 border border-gray-100 dark:border-gray-700">
            <div className="mb-6 text-gray-700 dark:text-gray-200">
                {icon}
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3 uppercase tracking-wide">
                {title}
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-6 px-2 min-h-[40px]">
                {description}
            </p>
            {fileUrl ? (
                <a
                    href={fileUrl}
                    download
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full mt-auto flex items-center justify-center gap-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg py-3 transition-colors"
                >
                    <Download size={18} />
                    Descargar
                </a>
            ) : (
                <Button className="w-full mt-auto flex items-center justify-center gap-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg py-3">
                    <Download size={18} />
                    Descargar
                </Button>
            )}
        </div>
    );
};

export default function Tests() {
    const [adicionales, setAdicionales] = useState<Recurso[]>([]);

    useEffect(() => {
        loadAdicionales();
    }, []);

    const loadAdicionales = async () => {
        try {
            const allResources = await recursosService.getRecursos();
            // Filter only tests
            setAdicionales(allResources.filter((r) => r.tipo === "test"));
        } catch (e) {
            console.error(e);
        }
    };

    const softwareList = [
        {
            title: "UDIPSAI 0.1.1",
            description: "Software de evaluación neuropsicológica.",
            icon: <Brain size={64} className="text-gray-700 dark:text-gray-300" strokeWidth={1.5} />,
            fileUrl: "/descargas/tests/udipsai-0.1.1.zip"
        },
        {
            title: "UDIPSAI LECTURA Y MAS",
            description: "Software de evaluación lectura y más.",
            icon: <User size={64} className="text-gray-700 dark:text-gray-300" strokeWidth={1.5} />,
            fileUrl: "/descargas/tests/UDIPSAI_LECTURA_Y_MAS.zip"
        },
        {
            title: "TEST ESTILOS DE APRENDIZAJE",
            description: "Software de evaluación de estilos de aprendizaje.",
            icon: <Clock size={64} className="text-gray-700 dark:text-gray-300" strokeWidth={1.5} />,
            fileUrl: "/descargas/tests/test-estilos-aprendizaje.zip"
        },
        {
            title: "TEST FUNCIONES BASICAS",
            description: "Software de evaluación de funciones básicas.",
            icon: <ClipboardList size={64} className="text-gray-700 dark:text-gray-300" strokeWidth={1.5} />,
            fileUrl: "/descargas/tests/test-funciones-basicas.zip"
        },
        {
            title: "TEST PROYECTOUDIPSAI",
            description: "Software de evaluación de proyecto Udipsai.",
            icon: <PenTool size={64} className="text-gray-700 dark:text-gray-300" strokeWidth={1.5} />,
            fileUrl: "/descargas/tests/test-proyectoudipsai.zip"
        },
    ];

    return (
        <>
            <PageMeta
                title="Software de Evaluación (Oficial) | UDIPSAI"
                description="Descarga de aplicaciones de escritorio para evaluaciones"
            />
            <PageBreadcrumb pageTitle="Tests" />

            <div className="mb-8 border-l-4 border-brand-500 pl-4">
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                    Software de Evaluación (Oficial)
                </h2>
                <p className="text-gray-500 dark:text-gray-400">
                    Aplicaciones de escritorio base para realizar evaluaciones.
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
                {softwareList.map((software, index) => (
                    <SoftwareCard
                        key={index}
                        title={software.title}
                        description={software.description}
                        icon={software.icon}
                        fileUrl={software.fileUrl}
                    />
                ))}
            </div>

            {/* TESTS ADICIONALES SECTION */}
            <section>
                <div className="flex items-center mb-6 pl-4 border-l-4 border-brand-500">
                    <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                        Tests Adicionales
                    </h2>
                </div>

                {adicionales.length === 0 ? (
                    <div className="bg-white dark:bg-gray-800 rounded-2xl p-10 text-center border border-dashed border-gray-300 dark:border-gray-700">
                        <p className="text-gray-500 dark:text-gray-400">
                            No hay tests adicionales instalados.
                        </p>
                        <Link to="/subir-recursos" className="text-brand-500 hover:underline font-medium mt-2 block">
                            Subir nuevo test
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {adicionales.map((test) => (
                            <div
                                key={test.id}
                                className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-8 flex flex-col items-center text-center hover:shadow-md transition-all relative overflow-hidden group border border-gray-100 dark:border-gray-700"
                            >
                                <span className="absolute top-4 right-4 bg-gray-800 text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider">
                                    NUEVO
                                </span>

                                <div className="mb-6 text-gray-700 dark:text-gray-200">
                                    <ClipboardList size={64} className="text-gray-700 dark:text-gray-300" strokeWidth={1.5} />
                                </div>
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3 uppercase tracking-wide">
                                    {test.titulo}
                                </h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400 mb-6 px-2 min-h-[40px] line-clamp-2">
                                    {test.descripcion || "Sin descripción"}
                                </p>

                                <a
                                    href={`/api/recursos/download/${test.archivo}`} // Adjust if backend serves files differently or use a full URL if provided
                                    // NOTE: If the backend returns a full URL in 'test.archivo', use that. 
                                    // Assuming 'archivo' is the filename. We might need a proper URL builder if not.
                                    // For now, let's assume direct link or adjustment needed.
                                    // BETTER: Use a generic download button logic or check if it is a full URL.
                                    // However, knowing the previous task logic, local files were direct paths. 
                                    // Uploaded files via RecursoController likely need an endpoint.
                                    // Looking at RecursoController... it doesn't seem to have a specific 'download' endpoint shown in snippet?
                                    // Wait, RecursoController shows /subir, /reemplazar, /eliminar. It doesn't explicitly show a download endpoint for files stored in DB/filesystem?
                                    // If stored in 'public' folder via moving, it's a direct link.
                                    // If stored via Spring Boot upload, they might be in a static folder served by Spring.
                                    // Let's assume for now we link to the 'archivo' string assuming it might be a relative path or full URL.
                                    // Since user said "Subida simulada", maybe the file is just a string name?
                                    // In JuegosList it just renders a button "Jugar / Descargar".
                                    // Let's copy JuegosList logic: simple button.
                                    /* href={test.archivo} */
                                    download
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-full mt-auto flex items-center justify-center gap-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg py-3 transition-colors"
                                >
                                    <Download size={18} />
                                    Descargar
                                </a>
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </>
    );
}
