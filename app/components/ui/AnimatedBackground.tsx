'use client'
import { motion } from 'framer-motion'

export default function AnimatedBackground() {
  return (
    <>
      <div className="absolute inset-0">
        <div className="absolute inset-0 opacity-20">
          <div 
            className="absolute top-0 left-0 w-full h-full"
            style={{
              background: 'radial-gradient(circle at 0% 0%, rgb(99, 102, 241) 0%, transparent 50%)'
            }}
          />
          <div 
            className="absolute bottom-0 right-0 w-full h-full"
            style={{
              background: 'radial-gradient(circle at 100% 100%, rgb(96, 165, 250) 0%, transparent 50%)'
            }}
          />
        </div>
      </div>

      <div className="absolute inset-0 overflow-hidden">
        {[
          { icon: '✦', size: 'text-xl', position: '-top-10 left-20', delay: 0 },
          { icon: '●', size: 'text-sm', position: 'top-20 -left-10', delay: 0.2 },
          { icon: '◆', size: 'text-lg', position: '-bottom-10 left-40', delay: 0.4 },
          { icon: '○', size: 'text-base', position: 'top-40 right-10', delay: 0.6 },
        ].map((element, index) => (
          <motion.span
            key={index}
            className={`absolute ${element.position} ${element.size} text-primary/20`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ 
              opacity: [0.5, 1, 0.5],
              y: [0, -15, 0],
            }}
            transition={{
              duration: 3,
              delay: element.delay,
              repeat: Infinity,
            }}
          >
            {element.icon}
          </motion.span>
        ))}
      </div>
    </>
  )
} 