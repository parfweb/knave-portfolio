export default function Projects() {
    const projects = [
        { title: "Project Alpha", category: "Web Design", img: "bg-blue-900" },
        { title: "Neon Pulse", category: "Interactive", img: "bg-purple-900" },
        { title: "Zenith", category: "E-commerce", img: "bg-emerald-900" },
    ];

    return (
        <div className="relative z-20 bg-[#121212] min-h-screen py-24 px-4 md:px-10">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-4xl md:text-6xl font-bold text-white mb-16 tracking-tight">Selected Work</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((p, i) => (
                        <div
                            key={i}
                            className="group relative h-[400px] rounded-2xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-md transition-all duration-500 hover:border-white/30 hover:bg-white/10"
                        >
                            {/* Placeholder Image Area */}
                            <div className={`absolute inset-0 ${p.img} opacity-50 group-hover:scale-105 transition-transform duration-700`} />

                            {/* Content */}
                            <div className="absolute inset-0 p-8 flex flex-col justify-end">
                                <p className="text-sm font-medium text-white/70 mb-2 uppercase tracking-wide">{p.category}</p>
                                <h3 className="text-3xl font-bold text-white mb-2 group-hover:translate-x-2 transition-transform">{p.title}</h3>
                                <div className="w-12 h-1 bg-white/50 rounded-full mt-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>

                            {/* Shine effect */}
                            <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
