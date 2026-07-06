"use client";

import { motion } from "framer-motion";

const rewards = [
  {
    icon: "💵",
    title: "Cash Payouts",
    description: "Direct bank transfers for every verified business you refer.",
  },
  {
    icon: "📶",
    title: "Airtime Bonuses",
    description: "Instant data and call credit bonuses for reaching milestones.",
  },
  {
    icon: "⚙️",
    title: "Pro Features",
    description: "Unlock premium inventory and financial reporting tools for free.",
  },
  {
    icon: "🤝",
    title: "Expert Support",
    description: "One-on-one business consultations with our top-tier advisors.",
  },
];

const steps = [
  {
    image: "/Overlay.png",
    title: "1. Share Link",
    description: "Copy your unique code and send it to your business network.",
  },
  {
    image: "/overlay2.png",
    title: "2. Friends Join",
    description: "They sign up and get an exclusive discount on their first month.",
  },
  {
    image: "/overlay3.png",
    title: "3. Earn Rewards",
    description: "Receive your payouts and bonuses as soon as they are verified.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <motion.header
        className="py-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
          <div className="text-green-600 font-extrabold text-xl">Ploy</div>
        </div>
      </motion.header>

      <section className="py-20 text-center">
        <div className="max-w-3xl mx-auto px-6">
          <motion.h1
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Invite Friends. Earn Rewards.
          </motion.h1>
          <motion.p
            className="mt-4 text-gray-600 text-lg"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Help local businesses grow with Ploy. Share your unique link and unlock cash, bonuses, and premium features for every successful signup.
          </motion.p>
          <motion.a
            className="mt-8 inline-block bg-green-600 text-white px-6 py-3 rounded-lg shadow-md hover:bg-green-700"
            href="#"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            Get Started Now
          </motion.a>
        </div>
      </section>

      <motion.section
        className="py-12"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={{
          hidden: { opacity: 0, y: 24 },
          visible: { opacity: 1, y: 0 },
        }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-2xl font-bold text-center mb-8">Your Rewards</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {rewards.map((reward, index) => (
              <motion.article
                key={reward.title}
                className="bg-white border border-gray-100 rounded-xl p-6 flex flex-col gap-3 shadow-sm"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                whileHover={{ y: -6, scale: 1.02 }}
              >
                <div className="w-11 h-11 rounded-lg bg-gray-50 flex items-center justify-center text-xl">{reward.icon}</div>
                <h3 className="text-lg font-semibold">{reward.title}</h3>
                <p className="text-sm text-gray-600">{reward.description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section
        className="py-20 bg-slate-50"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">Three Simple Steps</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                className="bg-white rounded-3xl border border-gray-100 p-8 text-center shadow-sm"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ y: -6, scale: 1.01 }}
              >
                <div>
                  <img src={step.image} alt={step.title} className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-2xl text-emerald-600" />
                </div>
                <p className="text-xs uppercase tracking-[0.4em] text-slate-400 mb-4">{step.title}</p>
                <p className="text-sm text-slate-600">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section
        className="py-20"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to grow together?</h2>
          <p className="text-gray-600 mb-8">Join the Ploy Ambassador program and start earning for every business you help professionalize.</p>
          <motion.a
            className="inline-flex items-center justify-center rounded-full bg-green-600 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-200/50 hover:bg-green-700"
            href="#"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            Start Referring Now
          </motion.a>
        </div>
      </motion.section>

      <motion.footer
        className="bg-slate-100 py-12"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-lg font-semibold mb-3">Ploy Financial</p>
          <p className="text-sm text-slate-500 mb-6">Modern financial tools for African SMEs. Built for growth, designed for simplicity.</p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-slate-500">
            <a href="#" className="hover:text-slate-900">Privacy</a>
            <span>•</span>
            <a href="#" className="hover:text-slate-900">Terms</a>
            <span>•</span>
            <a href="#" className="hover:text-slate-900">Support</a>
          </div>
          <p className="text-xs text-slate-400 mt-8">© 2026 Ploy Financial. All rights reserved.</p>
        </div>
      </motion.footer>
    </main>
  );
}
