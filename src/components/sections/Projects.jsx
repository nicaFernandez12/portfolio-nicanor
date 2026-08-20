import { RevealOnScroll } from "../RevealOnScroll"

export const Projects = () => {
    return <section id="projects" className="min-h-screen flex items-center justify-center py-20">

        <RevealOnScroll>
            <div className="max-w-5xl mx-auto px-4">
                <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
                    Projects
                </h2>
                <p className="p-3">Actualmente he participado en el desarrollo de pocos proyectos, pero cada uno de estos realizado con dedicación y priorizando tanto el aprendizaje de habilidades técnicas como la correcta coordinación de tareas en equipo. </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-6 rounded-xl border boder-white/10 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all">
                        <h3 className="text-xl font-bold mb-2">
                            King of The South e-commerce
                        </h3>
                        <p className="text-gray-400 mb-4">
                            Proyecto de aplicación para un e-commerce ficticio de venta de ropa
                        </p>
                        <div className="flex flex-wrap gap-2 mb-4">
                            {["ReactNative", "Expo", "NodeJS", "Express"].map((tech, key) => (
                                <span className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition">
                                    {tech}
                                </span>
                            ))}
                        </div>


                        <div className="flex justify-between items-center">
                            <a href="https://github.com/sebareibold/e-commerce-practice-app" className="text-blue-400 hover:text-blue-300 transition-colors my-4 hover:cursor-pointer">
                                View Project on GitHub
                            </a>
                        </div>
                    </div>

                    <div className="p-6 rounded-xl border boder-white/10 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all">
                        <h3 className="text-xl font-bold mb-2">
                            Realtime Tic-Tac-Toe
                        </h3>
                        <p className="text-gray-400 mb-4">
                            Programación del Juego Ta-Te-Ti (Tic-Tac-Toe en inglés) con arquitectura Cliente-Servidor utilizando websockets.
                        </p>
                        <div className="flex flex-wrap gap-2 mb-4">
                            {["React", "Typescript", "Vite", "NodeJS", "Socket.io"].map((tech, key) => (
                                <span className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition">
                                    {tech}
                                </span>
                            ))}
                        </div>


                        <div className="flex justify-between items-center">
                            <a href="https://github.com/sebareibold/tateti-realtime.git" className="text-blue-400 hover:text-blue-300 transition-colors my-4 hover:cursor-pointer">
                                View Project on GitHub
                            </a>
                        </div>
                    </div>

                    <div className="p-6 rounded-xl border boder-white/10 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all">
                        <h3 className="text-xl font-bold mb-2">
                            Portfolio
                        </h3>
                        <p className="text-gray-400 mb-4">
                            Portfolio para la organización y presentación de proyectos web
                        </p>
                        <div className="flex flex-wrap gap-2 mb-4">
                            {["React", "Vite", "TailwindCSS"].map((tech, key) => (
                                <span className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition">
                                    {tech}
                                </span>
                            ))}
                        </div>


                        <div className="flex justify-between items-center">
                            <a href="https://github.com/nicaFernandez12/portfolio-nicanor.git" className="text-blue-400 hover:text-blue-300 transition-colors my-4 hover:cursor-pointer">
                                View Project on GitHub
                            </a>
                        </div>
                    </div>

                </div>
            </div>
        </RevealOnScroll>

    </section>
}