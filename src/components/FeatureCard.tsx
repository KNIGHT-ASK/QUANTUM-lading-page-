import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';

interface FeatureCardProps {
    icon: LucideIcon;
    title: string;
    description: string;
    delay?: number;
}

export default function FeatureCard({ icon: Icon, title, description, delay = 0 }: FeatureCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay }}
            className="interactive-card p-8 rounded-2xl relative overflow-hidden group"
        >
            {/* Hover Gradient Background */}
            <div className="absolute inset-0 bg-primary-gradient opacity-0 group-hover:opacity-5 transition-opacity duration-300"></div>

            {/* Icon */}
            <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border border-white/10 group-hover:border-primary-main/50">
                <Icon className="w-6 h-6 text-primary-main" />
            </div>

            {/* Content */}
            <h3 className="text-xl font-bold mb-3 text-text-primary group-hover:text-primary-main transition-colors">
                {title}
            </h3>
            <p className="text-text-secondary leading-relaxed text-sm">
                {description}
            </p>

            {/* Border Glow */}
            <div className="absolute inset-0 border border-white/5 rounded-2xl pointer-events-none group-hover:border-primary-main/30 transition-colors"></div>
        </motion.div>
    );
}
