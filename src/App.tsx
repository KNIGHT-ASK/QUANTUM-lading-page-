import Navigation from './components/Navigation';
import Hero from './components/Hero';
import FeatureCard from './components/FeatureCard';
import HardwareStatus from './components/HardwareStatus';
import Footer from './components/Footer';
import { ShieldCheck, Layers, Activity, Zap, Code2, Database } from 'lucide-react';
import { motion } from 'framer-motion';

function App() {
  const features = [
    {
      icon: ShieldCheck,
      title: "Physics-First Validation",
      description: "Stop hallucinating invalid circuits. Our engine validates against No-Cloning and Unitarity laws before code generation."
    },
    {
      icon: Layers,
      title: "Hybrid Architecture",
      description: "Combines the speed of Node.js MCP with the scientific rigor of Python 3.11, Qiskit, and Stim."
    },
    {
      icon: Zap,
      title: "Error Mitigation",
      description: "Automated ZNE and PEC pipelines using Mitiq to suppress noise in NISQ experiments."
    },
    {
      icon: Activity,
      title: "Live Hardware-Aware",
      description: "Queries real-time backend calibration data (T1, T2) to optimize transpilation routing."
    },
    {
      icon: Code2,
      title: "Specialized Algorithms",
      description: "Pre-built suites for VQE Chemistry, QEC Surface Codes, and QAOA Optimization."
    },
    {
      icon: Database,
      title: "Knowledge Base",
      description: "Integrated access to physical constants, axioms, and hardware topology graphs."
    }
  ];

  return (
    <div className="min-h-screen bg-background-main text-text-primary font-sans selection:bg-primary-main/30">
      <Navigation />

      <main>
        <Hero />

        {/* Features Section */}
        <section id="features" className="py-24 relative overflow-hidden">
          <div className="container mx-auto px-6 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-5xl font-bold mb-4">
                Powered by <span className="text-gradient-primary">Quantum Coherence</span>
              </h2>
              <p className="text-text-secondary max-w-2xl mx-auto text-lg">
                The only coding assistant that understands the laws of physics.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature, idx) => (
                <FeatureCard
                  key={idx}
                  icon={feature.icon}
                  title={feature.title}
                  description={feature.description}
                  delay={idx * 0.1}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Live Status Section */}
        <section id="architecture" className="py-24 bg-black/20 border-y border-white/5 relative">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-12 flex flex-col md:flex-row items-end justify-between gap-6"
            >
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-2">Live Backend Status</h2>
                <p className="text-text-secondary">Real-time telemetry / Mock connection to QuantumForge MCP.</p>
              </div>
              <div className="flex items-center gap-2 text-sm font-mono text-primary-main">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-main opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-primary-main"></span>
                </span>
                MCP Connected
              </div>
            </motion.div>

            <HardwareStatus />
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-32 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary-main/5 pointer-events-none"></div>
          <div className="container mx-auto px-6 text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-6xl font-bold mb-8">Ready to <span className="text-gradient-secondary">Entangle</span>?</h2>
              <p className="text-xl text-text-secondary mb-10 max-w-2xl mx-auto">
                Join the quantum revolution with a co-pilot that keeps your qubits coherent.
              </p>
              <button className="px-10 py-5 bg-white text-background-main font-bold rounded-full hover:scale-105 transition-transform shadow-glow-lg text-lg">
                Get Early Access
              </button>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default App
