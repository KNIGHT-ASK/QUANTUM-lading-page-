import { useState, useEffect } from 'react';
import { motion, useScroll } from 'framer-motion';
import { Atom, Github, Cpu } from 'lucide-react';

export default function Navigation() {
    const { scrollY } = useScroll();
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        return scrollY.onChange((latest: number) => {
            setIsScrolled(latest > 50);
        });
    }, [scrollY]);

    return (
        <motion.nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'py-4 glass' : 'py-6 bg-transparent'}`}
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
            <div className="container mx-auto px-6 flex items-center justify-between">
                {/* Logo */}
                <div className="flex items-center gap-2 cursor-pointer group">
                    <div className="relative">
                        <Atom className="w-8 h-8 text-primary-main animate-spin-slow" />
                        <div className="absolute inset-0 bg-primary-main/20 blur-lg rounded-full animate-pulse-slow"></div>
                    </div>
                    <span className="font-headings font-bold text-xl tracking-wide group-hover:text-primary-main transition-colors">
                        Quantum<span className="text-primary-main">Forge</span>
                    </span>
                </div>

                {/* Links */}
                <div className="hidden md:flex items-center gap-8">
                    {['Features', 'Architecture', 'Docs'].map((item) => (
                        <a
                            key={item}
                            href={`#${item.toLowerCase()}`}
                            className="text-sm font-medium text-text-secondary hover:text-white transition-colors relative group"
                        >
                            {item}
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary-main transition-all group-hover:w-full"></span>
                        </a>
                    ))}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-4">
                    <a href="https://github.com/KNIGHT-ASK/QUANTUM_DEV" target="_blank" rel="noopener noreferrer" className="p-2 text-text-secondary hover:text-white transition-colors">
                        <Github className="w-5 h-5" />
                    </a>
                    <button className="hidden md:flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-all hover:scale-105 active:scale-95">
                        <Cpu className="w-4 h-4 text-primary-main" />
                        <span className="text-sm font-medium">Launch App</span>
                    </button>
                </div>
            </div>
        </motion.nav>
    );
}
