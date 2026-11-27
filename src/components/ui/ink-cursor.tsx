import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'

export default function InkCursor() {
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const ringX = useSpring(x, { stiffness: 420, damping: 34, mass: 0.5 })
  const ringY = useSpring(y, { stiffness: 420, damping: 34, mass: 0.5 })

  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [hover, setHover] = useState(false)

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)')
    setEnabled(fine.matches)
    if (!fine.matches) return

    document.body.classList.add('custom-cursor')

    const handleMove = (event: PointerEvent) => {
      x.set(event.clientX)
      y.set(event.clientY)

      const target = event.target as Element
      // Hero ka apna cursor hai, isliye yahan ye cursor chhup jayega
      setVisible(!target.closest?.('.ea-hero'))
      setHover(!!target.closest?.('a, button'))
    }

    const hide = () => setVisible(false)

    window.addEventListener('pointermove', handleMove)
    document.documentElement.addEventListener('mouseleave', hide)

    return () => {
      window.removeEventListener('pointermove', handleMove)
      document.documentElement.removeEventListener('mouseleave', hide)
      document.body.classList.remove('custom-cursor')
    }
  }, [x, y])

  if (!enabled) return null

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[9999]">
      {/* Bahar ka ring, links par bada ho jata hai */}
      <motion.div
        className="absolute left-0 top-0 h-10 w-10 rounded-full border border-[#ff4829]"
        style={{ x: ringX, y: ringY, marginLeft: -20, marginTop: -20 }}
        animate={{ scale: hover ? 1.5 : 1, opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      />
      {/* Andar ka dot */}
      <motion.div
        className="absolute left-0 top-0 h-2 w-2 rounded-full bg-[#ff4829]"
        style={{ x, y, marginLeft: -4, marginTop: -4 }}
        animate={{ opacity: visible ? 1 : 0, scale: hover ? 0 : 1 }}
        transition={{ duration: 0.2 }}
      />
    </div>
  )
}