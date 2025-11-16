'use client'

import { useState } from 'react'
import { MapPin, Calendar, Users, Train, Car, FileText, Plus, ChevronRight } from 'lucide-react'
import CityDropdown from './CityDropdown'
import DatePicker from './DatePicker'
import PassengerDropdown from './PassengerDropdown'

const tabs = [
  { id: 'train', label: 'احجز القطار', icon: Train },
  { id: 'train-car', label: 'تذاكر السفر + شحن السيارات', icon: Car },
  { id: 'car', label: 'شحن السيارات', icon: Car },
  { id: 'manage', label: 'إدارة الحجز', icon: FileText },
  { id: 'services', label: 'خدمات إضافية', icon: Plus },
]

export default function BookingForm() {
  const [activeTab, setActiveTab] = useState('train')
  const [tripType, setTripType] = useState<'one-way' | 'round-trip'>('one-way')
  const [fromCity, setFromCity] = useState('بقيق')
  const [toCity, setToCity] = useState('الرياض')
  const [date, setDate] = useState<Date>(new Date(2025, 10, 12))
  const [passengers, setPassengers] = useState({
    adults: 1,
    children: 0,
    infants: 0
  })

  const handleBooking = () => {
    console.log('Booking:', { fromCity, toCity, date, passengers, tripType })
    alert('تم تسجيل الحجز! (هذا مجرد عرض توضيحي)')
  }

  return (
    <div className="max-w-6xl mx-auto">
      {/* Tabs */}
      <div className="flex flex-wrap gap-2 mb-1">
        {tabs.map((tab) => {
          const Icon = tab.icon
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-5 py-3 font-medium transition-all text-sm ${
                activeTab === tab.id
                  ? 'bg-[#0d9488] text-white'
                  : 'bg-[#334155] text-white hover:bg-[#475569]'
              }`}
              style={{ borderRadius: '4px 4px 0 0' }}
            >
              <Icon className="w-5 h-5" />
              <span className="text-sm">{tab.label}</span>
            </button>
          )
        })}
      </div>

      {/* Main booking card */}
      <div className="bg-white shadow-2xl p-8" style={{ borderRadius: '0 8px 8px 8px' }}>
        {/* Trip type toggle */}
        <div className="flex gap-4 mb-6">
          <button
            onClick={() => setTripType('one-way')}
            className={`flex-1 py-3 px-6 rounded-full font-medium transition-all text-sm ${
              tripType === 'one-way'
                ? 'bg-[#0d9488] text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            مسار واحد
          </button>
          <button
            onClick={() => setTripType('round-trip')}
            className={`flex-1 py-3 px-6 rounded-full font-medium transition-all text-sm ${
              tripType === 'round-trip'
                ? 'bg-[#0d9488] text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            ذهاب وعودة
          </button>
        </div>

        {/* Booking fields */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {/* From/To Cities */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#0d9488]" />
              من → الى
            </label>
            <div className="flex items-center gap-2">
              <CityDropdown
                value={fromCity}
                onChange={setFromCity}
                placeholder="من"
                excludeCity={toCity}
              />
              <span className="text-gray-400">→</span>
              <CityDropdown
                value={toCity}
                onChange={setToCity}
                placeholder="إلى"
                excludeCity={fromCity}
              />
            </div>
          </div>

          {/* Date Picker */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#0d9488]" />
              مواعيد السفر
            </label>
            <DatePicker value={date} onChange={setDate} />
          </div>

          {/* Passengers */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
              <Users className="w-4 h-4 text-[#0d9488]" />
              المسافرين
            </label>
            <PassengerDropdown value={passengers} onChange={setPassengers} />
          </div>
        </div>

        {/* Promo code */}
        <div className="mb-6">
          <button className="flex items-center gap-2 text-[#0d9488] hover:text-[#0f766e] transition-colors">
            <Plus className="w-4 h-4" />
            <span className="text-sm font-medium">اضف الرمز الترويجي</span>
          </button>
        </div>

        {/* Submit button */}
        <div className="flex justify-start">
          <button
            onClick={handleBooking}
            className="bg-[#0d9488] hover:bg-[#0f766e] text-white px-12 py-3.5 rounded-md font-bold text-base flex items-center gap-2 transition-all shadow-lg hover:shadow-xl"
          >
            <span>اختيار الرحلة</span>
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  )
}

