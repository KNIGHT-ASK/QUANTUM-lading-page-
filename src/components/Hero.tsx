import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Terminal } from 'lucide-react';

export default function Hero() {


    useEffect(() => {
        // Ambient particle animation logic could go here
        // For now, we rely on the CSS gradients and motion props
    }, []);

    return (
        <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
            {/* Background Elements */}
            <div className="absolute inset-0 bg-background-main">
                {/* Gradient Orbs */}
                <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-primary-main/20 rounded-full blur-[120px] animate-pulse-slow"></div>
                <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-secondary-main/20 rounded-full blur-[100px] animate-pulse-slow" style={{ animationDelay: '1.5s' }}></div>

                {/* Grid Pattern */}
                <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '50px 50px' }}></div>
            </div>

            <div className="container mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                {/* Left Column: Text */}
                <div className="max-w-2xl">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="flex items-center gap-2 mb-6"
                    >
                        <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-primary-main">
                            v1.0.0 PUBLIC BETA
                        </span>
                        <span className="h-px w-10 bg-white/10"></span>
                    </motion.div>

                    <motion.h1
                        className="text-5xl md:text-7xl font-bold leading-tight mb-6"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        Physics-Aware <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-main to-secondary-main">
                            Quantum Co-pilot
                        </span>
                    </motion.h1>

                    <motion.p
                        className="text-xl text-text-secondary mb-8 leading-relaxed max-w-lg"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    >
                        Validate, Transpile, and Execute. Bridge the gap between abstract theory and executable Qiskit code in milliseconds.
                    </motion.p>

                    <motion.div
                        className="flex flex-col sm:flex-row gap-4"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                    >
                        <button className="px-8 py-4 bg-primary-main text-background-main font-bold rounded-xl hover:bg-white transition-colors flex items-center justify-center gap-2 group shadow-glow-sm hover:shadow-glow-lg">
                            Start Experiment
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                        <button className="px-8 py-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors flex items-center justify-center gap-2 text-white font-medium backdrop-blur-sm">
                            <Terminal className="w-5 h-5 text-secondary-main" />
                            View Documentation
                        </button>
                    </motion.div>
                </div>

                {/* Right Column: Code/Visual */}
                <motion.div
                    className="relative hidden lg:block"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.4 }}
                >
                    {/* Abstract Quantum Visualization Placeholder */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-primary-main/20 to-secondary-main/20 blur-[60px] rounded-full"></div>

                    {/* Code Window */}
                    <div className="relative glass rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                        <div className="flex items-center gap-2 px-4 py-3 bg-white/5 border-b border-white/5">
                            <div className="w-3 h-3 rounded-full bg-red-400"></div>
                            <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                            <div className="w-3 h-3 rounded-full bg-green-400"></div>
                            <div className="ml-4 text-xs font-mono text-text-muted">vqe_simulation.py</div>
                        </div>
                        <div className="p-6 font-mono text-sm leading-relaxed overflow-x-auto">
                            <div className="text-secondary-main">import <span className="text-white">qiskit</span></div>
                            <div className="text-secondary-main mb-4">from <span className="text-white">qforge</span> import <span className="text-primary-main">PhysicsValidator</span></div>

                            <div className="text-text-secondary"># Validate circuit topology</div>
                            <div className="text-white"><span className="text-secondary-main">validator</span> = PhysicsValidator(backend=<span className="text-green-400">'ibm_brisbane'</span>)</div>
                            <div className="text-white mb-4">is_valid = validator.check_connectivity(circuit)</div>

                            <div className="text-text-secondary"># Execute with Error Mitigation</div>
                            <div className="text-white">job = <span className="text-primary-main">Runtime.run</span>(</div>
                            <div className="pl-4 text-white">circuit,</div>
                            <div className="pl-4 text-white">resilience_level=<span className="text-orange-400">2</span> <span className="text-text-muted"># ZNE + PEC</span></div>
                            <div className="text-white">)</div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
