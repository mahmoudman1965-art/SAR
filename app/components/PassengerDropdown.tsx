'use client'

import { useState, useRef, useEffect } from 'react'
import { ChevronDown, Plus, Minus } from 'lucide-react'

interface Passengers {
  adults: number
  children: number
  infants: number
}

interface PassengerDropdownProps {
  value: Passengers
  onChange: (passengers: Passengers) => void
}

export default function PassengerDropdown({ value, onChange }: PassengerDropdownProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [tempValue, setTempValue] = useState(value)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
        setTempValue(value) // Reset to original value if cancelled
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [value])

  const formatPassengers = (passengers: Passengers) => {
    const parts = []
    if (passengers.adults > 0) parts.push(`${passengers.adults} بالغ`)
    if (passengers.children > 0) parts.push(`${passengers.children} طفل`)
    if (passengers.infants > 0) parts.push(`${passengers.infants} رضيع`)
    return parts.join(', ') || '0 مسافر'
  }

  const handleIncrement = (type: keyof Passengers) => {
    setTempValue(prev => ({
      ...prev,
      [type]: prev[type] + 1
    }))
  }

  const handleDecrement = (type: keyof Passengers) => {
    setTempValue(prev => ({
      ...prev,
      [type]: Math.max(0, prev[type] - 1)
    }))
  }

  const handleApply = () => {
    onChange(tempValue)
    setIsOpen(false)
  }

  return (
    <div ref={dropdownRef} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-right hover:bg-gray-100 transition-colors flex items-center justify-between"
      >
        <span className="font-medium text-gray-700">{formatPassengers(value)}</span>
        <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-xl z-[9999] p-4 min-w-[320px]">
          {/* Adults */}
          <div className="flex items-center justify-between py-3 border-b">
            <div>
              <div className="font-medium text-gray-700">بالغ</div>
              <div className="text-sm text-gray-500">العمر +12</div>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => handleDecrement('adults')}
                disabled={tempValue.adults === 0}
                className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-8 text-center font-medium">{tempValue.adults}</span>
              <button
                type="button"
                onClick={() => handleIncrement('adults')}
                className="w-8 h-8 rounded-full bg-[#0d9488] text-white flex items-center justify-center hover:bg-[#0f766e] transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Children */}
          <div className="flex items-center justify-between py-3 border-b">
            <div>
              <div className="font-medium text-gray-700">طفل</div>
              <div className="text-sm text-gray-500">العمر 2-11</div>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => handleDecrement('children')}
                disabled={tempValue.children === 0}
                className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-8 text-center font-medium">{tempValue.children}</span>
              <button
                type="button"
                onClick={() => handleIncrement('children')}
                className="w-8 h-8 rounded-full bg-[#0d9488] text-white flex items-center justify-center hover:bg-[#0f766e] transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Infants */}
          <div className="flex items-center justify-between py-3">
            <div>
              <div className="font-medium text-gray-700">رضيع</div>
              <div className="text-sm text-gray-500">العمر 0-1</div>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => handleDecrement('infants')}
                disabled={tempValue.infants === 0}
                className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-8 text-center font-medium">{tempValue.infants}</span>
              <button
                type="button"
                onClick={() => handleIncrement('infants')}
                className="w-8 h-8 rounded-full bg-[#0d9488] text-white flex items-center justify-center hover:bg-[#0f766e] transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Apply button */}
          <button
            type="button"
            onClick={handleApply}
            className="w-full mt-4 bg-[#0d9488] text-white py-2 px-4 rounded-lg hover:bg-[#0f766e] transition-colors font-medium"
          >
            تطبيق
          </button>
        </div>
      )}
    </div>
  )
}

