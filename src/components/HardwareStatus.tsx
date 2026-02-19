import { motion } from 'framer-motion';
import { Activity, Cpu } from 'lucide-react';

const BACKENDS = [
    { name: 'ibm_brisbane', status: 'active', pending_jobs: 4, qubits: 127, avg_queue_time_min: 12 },
    { name: 'ibm_kyoto', status: 'active', pending_jobs: 142, qubits: 127, avg_queue_time_min: 450 },
    { name: 'ibm_osaka', status: 'maintenance', pending_jobs: 0, qubits: 127, avg_queue_time_min: -1 }
];

export default function HardwareStatus() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BACKENDS.map((backend, index) => (
                <motion.div
                    key={backend.name}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="glass p-6 rounded-xl border border-white/5 relative overflow-hidden group hover:border-primary-main/30 transition-colors"
                >
                    <div className="flex items-center justify-between mb-4">
                        <h4 className="font-mono text-lg font-bold text-text-primary group-hover:text-primary-main transition-colors">
                            {backend.name}
                        </h4>
                        <div className={`flex items-center gap-2 px-2 py-1 rounded-full text-xs font-bold ${backend.status === 'active'
                            ? 'bg-semantic-success/10 text-semantic-success border border-semantic-success/20'
                            : 'bg-semantic-warning/10 text-semantic-warning border border-semantic-warning/20'
                            }`}>
                            <div className={`w-2 h-2 rounded-full ${backend.status === 'active' ? 'bg-semantic-success animate-pulse' : 'bg-semantic-warning'}`}></div>
                            {backend.status.toUpperCase()}
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1">
                            <span className="text-xs text-text-secondary flex items-center gap-1">
                                <Cpu className="w-3 h-3" /> Qubits
                            </span>
                            <span className="font-mono text-xl font-bold">{backend.qubits}</span>
                        </div>

                        <div className="flex flex-col gap-1">
                            <span className="text-xs text-text-secondary flex items-center gap-1">
                                <Activity className="w-3 h-3" /> Queue
                            </span>
                            <span className="font-mono text-xl font-bold">
                                {backend.avg_queue_time_min >= 0 ? `${backend.avg_queue_time_min}m` : '-'}
                            </span>
                        </div>
                    </div>

                    {/* Decorative Background */}
                    {backend.status === 'active' && (
                        <div className="absolute -right-10 -bottom-10 w-32 h-32 bg-semantic-success/5 rounded-full blur-2xl group-hover:bg-semantic-success/10 transition-colors"></div>
                    )}
                </motion.div>
            ))}
        </div>
    );
}
