import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Monitor, Gamepad2, Download } from "lucide-react";
import PageMeta from "../../components/common/PageMeta";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import { Recurso, recursosService } from "../../services/recursos";

export default function JuegosList() {
    const [adicionales, setAdicionales] = useState<Recurso[]>([]);

    useEffect(() => {
        loadAdicionales();
    }, []);

    const loadAdicionales = async () => {
        try {
            const allResources = await recursosService.getRecursos();
            // Filter only games
            setAdicionales(allResources.filter((r) => r.tipo === "juego"));
        } catch (e) {
            console.error(e);
        }
    };

    return (
        <>
            <PageMeta
                title="Juegos | UDIPSAI"
                description="Juegos de estimulación cognitiva y palabras"
            />
            <PageBreadcrumb pageTitle="Juegos" />

            {/* JUEGOS OFICIALES SECTION */}
            <section className="mb-12">
                <div className="flex items-center mb-6 pl-4 border-l-4 border-brand-500">
                    <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                        Juegos Oficiales
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {/* Card 1: Entrenamiento Cognitivo (Online) */}
                    <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm p-8 flex flex-col items-center text-center hover:shadow-lg transition-transform hover:-translate-y-1 duration-300 relative overflow-hidden group">
                        <div className="absolute top-0 left-0 w-full h-2 bg-brand-500"></div>
                        <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/10 rounded-2xl text-brand-500">
                            <Monitor size={48} strokeWidth={2} />
                        </div>

                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                            Estimulacion Cognitiva
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mb-8 max-w-[250px]">
                            Juega online para estimular tus habilidades cognitivas.
                        </p>

                        <div className="mt-auto w-full flex flex-col gap-3">
                            <Link
                                to="/juegos/estimulacion"
                                className="w-full bg-brand-600 hover:bg-brand-700 text-white font-semibold py-3 px-6 rounded-xl flex items-center justify-center gap-2 transition-colors"
                            >
                                <Gamepad2 size={20} />
                                Jugar Online
                            </Link>
                        </div>
                    </div>

                    {/* Card 2: Juego de Palabras */}
                    <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm p-8 flex flex-col items-center text-center hover:shadow-lg transition-transform hover:-translate-y-1 duration-300 relative overflow-hidden group">
                        <div className="absolute top-0 left-0 w-full h-2 bg-brand-500"></div>
                        <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/10 rounded-2xl text-brand-500">
                            <Gamepad2 size={48} strokeWidth={2} />
                        </div>

                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                            Juego de Palabras
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mb-8 max-w-[250px]">
                            Juego interactivo para el desarrollo de vocabulario.
                        </p>

                        <div className="mt-auto w-full flex flex-col gap-3">
                            <Link
                                to="/juegos/palabras"
                                className="w-full bg-brand-600 hover:bg-brand-700 text-white font-semibold py-3 px-6 rounded-xl flex items-center justify-center gap-2 transition-colors"
                            >
                                <Gamepad2 size={20} />
                                Jugar Online
                            </Link>
                        </div>
                    </div>

                    {/* Card 3: Entrenamiento Cognitivo (Descargar) */}
                    <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm p-8 flex flex-col items-center text-center hover:shadow-lg transition-transform hover:-translate-y-1 duration-300 relative overflow-hidden group">
                        <div className="absolute top-0 left-0 w-full h-2 bg-gray-500"></div>
                        <div className="mb-6 p-4 bg-gray-100 dark:bg-gray-700/50 rounded-2xl text-gray-600 dark:text-gray-300">
                            <Download size={48} strokeWidth={2} />
                        </div>

                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                            Entrenamiento Cognitivo (Escritorio)
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mb-8 max-w-[250px]">
                            Versión de escritorio para jugar sin conexión a internet.
                        </p>

                        <div className="mt-auto w-full flex flex-col gap-3">
                            <a
                                href="/descargas/juegos/JuegoEscritorio.zip"
                                download
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full bg-gray-800 hover:bg-gray-900 text-white dark:bg-gray-700 dark:hover:bg-gray-600 font-semibold py-3 px-6 rounded-xl flex items-center justify-center gap-2 transition-colors"
                            >
                                <Download size={20} />
                                Descargar .ZIP
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* JUEGOS ADICIONALES SECTION */}
            <section>
                <div className="flex items-center mb-6 pl-4 border-l-4 border-brand-500">
                    <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                        Juegos Adicionales
                    </h2>
                </div>

                {adicionales.length === 0 ? (
                    <div className="bg-white dark:bg-gray-800 rounded-2xl p-10 text-center border border-dashed border-gray-300 dark:border-gray-700">
                        <p className="text-gray-500 dark:text-gray-400">
                            No hay juegos adicionales instalados.
                        </p>
                        <Link to="/subir-recursos" className="text-brand-500 hover:underline font-medium mt-2 block">
                            Subir nuevo juego
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {adicionales.map((juego) => (
                            <div
                                key={juego.id}
                                className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm p-8 flex flex-col items-center text-center hover:shadow-lg transition-all relative overflow-hidden"
                            >
                                {/* New Badge? Assuming new for now if recently added */}
                                <span className="absolute top-4 right-4 bg-gray-800 text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider">
                                    NUEVO
                                </span>

                                <div className="mb-4 p-4 bg-brand-50 dark:bg-brand-900/10 rounded-full text-brand-500">
                                    <Gamepad2 size={32} />
                                </div>

                                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                                    {juego.titulo}
                                </h3>
                                <p className="text-sm text-gray-400 mb-6 line-clamp-2">
                                    {juego.descripcion || "Sin descripción"}
                                </p>

                                <a
                                    href={`/api/recursos/download/${juego.archivo}`}
                                    download
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-full mt-auto bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-800 dark:text-white font-medium py-2 rounded-xl text-sm transition-colors flex items-center justify-center gap-2"
                                >
                                    <Download size={16} />
                                    Jugar / Descargar
                                </a>
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </>
    );
}
