"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import type { LucideIcon } from "lucide-react"

interface QuickActionCardProps {
  icon: LucideIcon
  title: string
  desc: string
  href: string
  color: string
  iconColor: string
}

export default function QuickActionCard({ icon: Icon, title, desc, href, color, iconColor }: QuickActionCardProps) {
  return (
    <motion.div whileHover={{ y: -4 }} whileTap={{ scale: 0.98 }} className="h-full">
      <Link
        href={href}
        className={`block h-full p-6 rounded-xl bg-gradient-to-br ${color} border border-slate-200 hover:shadow-lg transition-all`}
      >
        <Icon className={`w-6 h-6 ${iconColor} mb-3`} />
        <h3 className="font-semibold text-slate-900 text-sm mb-1">{title}</h3>
        <p className="text-xs text-slate-600">{desc}</p>
      </Link>
    </motion.div>
  )
}
