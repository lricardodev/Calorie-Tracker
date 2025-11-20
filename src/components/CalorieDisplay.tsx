import { motion } from 'framer-motion'

type CalorieDisplayProps = {
    calories: number
    text: string
}

export default function CalorieDisplay({calories, text} : CalorieDisplayProps) {
  const isPositive = calories >= 0
  const colorClass = text === 'Consumidas' 
    ? 'from-emerald-500 to-teal-600' 
    : text === 'Ejercicio' 
    ? 'from-orange-500 to-red-600' 
    : isPositive 
    ? 'from-blue-500 to-cyan-600' 
    : 'from-purple-500 to-pink-600'

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, type: "spring" }}
      whileHover={{ scale: 1.05, y: -5 }}
      className={`relative bg-gradient-to-br ${colorClass} rounded-2xl p-8 shadow-2xl overflow-hidden group`}
    >
      <div className="absolute inset-0 bg-white/10 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      <div className="relative z-10 text-center">
        <motion.span 
          className="block font-black text-6xl md:text-7xl text-white mb-3"
          key={calories}
          initial={{ scale: 1.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          {calories.toLocaleString()}
        </motion.span>
        <p className="text-white/90 font-bold text-lg md:text-xl uppercase tracking-wide">
          {text}
        </p>
      </div>
      <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12"></div>
    </motion.div>
  )
}
