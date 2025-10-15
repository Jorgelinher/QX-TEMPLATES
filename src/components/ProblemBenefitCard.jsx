'use client'

import { motion } from 'framer-motion'
import { AlertTriangle, CheckCircle, Lightbulb, Target } from 'lucide-react'

export default function ProblemBenefitCard({ template }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8"
    >
      {/* Problem Section */}
      <div className="card p-6 border-l-4 border-red-500">
        <div className="flex items-center mb-4">
          <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center mr-3">
            <AlertTriangle className="h-5 w-5 text-red-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">Problema que Resuelve</h3>
        </div>
        <p className="text-gray-700 leading-relaxed">
          {template.problem}
        </p>
      </div>

      {/* Benefit Section */}
      <div className="card p-6 border-l-4 border-green-500">
        <div className="flex items-center mb-4">
          <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-3">
            <CheckCircle className="h-5 w-5 text-green-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">Beneficio que Obtienes</h3>
        </div>
        <p className="text-gray-700 leading-relaxed">
          {template.benefit}
        </p>
      </div>
    </motion.div>
  )
}
