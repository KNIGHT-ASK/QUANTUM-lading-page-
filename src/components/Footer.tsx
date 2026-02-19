import { Atom, Github, Twitter } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="border-t border-white/10 bg-background-secondary pt-16 pb-8">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-2">
                        <div className="flex items-center gap-2 mb-4">
                            <Atom className="w-6 h-6 text-primary-main" />
                            <span className="font-headings font-bold text-xl">QuantumForge</span>
                        </div>
                        <p className="text-text-secondary max-w-sm mb-6">
                            The first physics-aware MCP server for quantum computing.
                            Bridging the gap between theory and execution.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition-colors">
                                <Github className="w-5 h-5 text-text-secondary hover:text-white" />
                            </a>
                            <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition-colors">
                                <Twitter className="w-5 h-5 text-text-secondary hover:text-white" />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-bold mb-4 text-white">Product</h4>
                        <ul className="space-y-2 text-text-secondary text-sm">
                            <li><a href="#" className="hover:text-primary-main transition-colors">Features</a></li>
                            <li><a href="#" className="hover:text-primary-main transition-colors">Architecture</a></li>
                            <li><a href="#" className="hover:text-primary-main transition-colors">Changelog</a></li>
                            <li><a href="#" className="hover:text-primary-main transition-colors">Roadmap</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold mb-4 text-white">Resources</h4>
                        <ul className="space-y-2 text-text-secondary text-sm">
                            <li><a href="#" className="hover:text-primary-main transition-colors">Documentation</a></li>
                            <li><a href="#" className="hover:text-primary-main transition-colors">API Reference</a></li>
                            <li><a href="#" className="hover:text-primary-main transition-colors">Community</a></li>
                            <li><a href="#" className="hover:text-primary-main transition-colors">GitHub</a></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-text-muted">
                    <p>© 2026 QuantumForge. All rights reserved.</p>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
