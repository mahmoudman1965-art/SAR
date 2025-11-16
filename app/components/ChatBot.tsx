'use client'

import { MessageCircle } from 'lucide-react'

export default function ChatBot() {
  return (
    <button
      className="fixed bottom-8 left-8 z-50 bg-[#0d9488] hover:bg-[#0f766e] text-white rounded-full p-4 shadow-2xl transition-all hover:scale-110 group"
      aria-label="Open chat"
    >
      <MessageCircle className="w-7 h-7" />
      <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 bg-gray-900 text-white text-xs rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
        ساعد
      </span>
    </button>
  )
}

