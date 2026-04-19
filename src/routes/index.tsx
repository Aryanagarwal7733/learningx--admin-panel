import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRight, Users, ShieldCheck, Zap } from 'lucide-react'
import { motion } from 'framer-motion'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] py-12 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <span className="px-3 py-1 text-xs font-medium tracking-wider text-primary uppercase bg-primary/10 rounded-full">
          Modern Admin Dashboard
        </span>
        <h1 className="mt-4 text-5xl font-extrabold tracking-tight sm:text-7xl">
          Manage your users with <br/>
          <span className="text-primary italic">Intelligence</span>
        </h1>
        <p className="mt-6 text-xl text-muted-foreground max-w-2xl mx-auto">
          A powerful, enterprise-grade admin template built with React, TanStack, and Tailwind CSS.
          Experience seamless navigation and lightning-fast form handling.
        </p>

        <div className="mt-10 flex items-center justify-center gap-x-6">
          <Link
            to="/register"
            className="rounded-full bg-primary px-8 py-3.5 text-lg font-semibold text-white shadow-lg hover:bg-primary/90 hover:scale-105 transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Get Started
          </Link>
          <Link to="/users" className="group text-lg font-semibold leading-6 text-foreground flex items-center gap-2">
            View Users <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </motion.div>

      <div className="mt-24 grid grid-cols-1 gap-12 sm:grid-cols-3 w-full max-w-5xl">
        {[
          { icon: Users, title: 'User Management', desc: 'Full CRUD operations with real-time pagination and filtering.' },
          { icon: ShieldCheck, title: 'Secure Forms', desc: 'Zod-powered validation ensures data integrity at every step.' },
          { icon: Zap, title: 'Lightning Fast', desc: 'Built on Vite and TanStack for unparalleled performance.' }
        ].map((feature, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
            className="p-8 rounded-3xl glass-card transition-all hover:-translate-y-2"
          >
            <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6">
              <feature.icon className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
            <p className="text-muted-foreground">{feature.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
