'use client'

import { useState, useRef, useEffect } from 'react'
import { ChevronDown } from 'lucide-react'

const cities = [
  { name: 'الرياض', code: 'RUH' },
  { name: 'الهفوف', code: 'HAF' },
  { name: 'بقيق', code: 'ABQ' },
  { name: 'الدمام', code: 'DMM' },
  { name: 'المجمعة', code: 'MAJ' },
  { name: 'القصيم', code: 'QSM' },
  { name: 'حائل', code: 'HAI' },
  { name: 'الجوف', code: 'JAU' },
]

interface CityDropdownProps {
  value: string
  onChange: (city: string) => void
  placeholder: string
  excludeCity?: string
}

export default function CityDropdown({ value, onChange, placeholder, excludeCity }: CityDropdownProps) {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const filteredCities = excludeCity 
    ? cities.filter(city => city.name !== excludeCity)
    : cities

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div ref={dropdownRef} className="relative flex-1">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-right hover:bg-gray-100 transition-colors flex items-center justify-between"
      >
        <span className="font-medium text-gray-700">{value || placeholder}</span>
        <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-xl z-[9999] max-h-64 overflow-y-auto">
          {filteredCities.map((city) => (
            <button
              key={city.code}
              type="button"
              onClick={() => {
                onChange(city.name)
                setIsOpen(false)
              }}
              className={`w-full px-4 py-3 text-right hover:bg-[#0d9488]/10 transition-colors flex items-center justify-between ${
                value === city.name ? 'bg-[#0d9488]/20 text-[#0d9488]' : 'text-gray-700'
              }`}
            >
              <span className="font-medium">{city.name}</span>
              <span className="text-sm text-gray-500">{city.code}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

