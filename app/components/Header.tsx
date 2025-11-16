'use client'

import { MessageCircle } from 'lucide-react'

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top Bar */}
      <div className="bg-[#0d9488] text-white py-2.5 px-4 text-xs">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
            <a href="tel:8001262000" className="hover:text-gray-200 transition-colors">
              8001262000 (07:00am – 11:00pm)
            </a>
            <button className="hover:text-gray-200 transition-colors flex items-center gap-1">
              ابدأ المحادثة
            </button>
            <a href="mailto:customercare@sar.com.sa" className="hover:text-gray-200 transition-colors">
              customercare@sar.com.sa
            </a>
          </div>
          <div className="hidden lg:block">
            <span>خدمة عملاء إدارة الموردين :0115250020</span>
          </div>
        </div>
      </div>

      {/* Secondary Top Bar */}
      <div className="bg-[#134e4a] text-white py-2 px-4 text-xs">
        <div className="container mx-auto flex justify-end items-center gap-6">
          <a href="#" className="hover:text-gray-200 transition-colors">برنامج حقوق التسمية</a>
          <a href="#" className="hover:text-gray-200 transition-colors">التوظيف</a>
          <a href="#" className="hover:text-gray-200 transition-colors">بوابة الموردين</a>
          <a href="#" className="hover:text-gray-200 transition-colors">منصة احسان</a>
          <a href="#" className="hover:text-gray-200 transition-colors">صرح لنا (نظام الابلاغ عن مخالفة)</a>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="bg-white shadow-md">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              <div className="flex items-center gap-2">
                <div className="text-2xl font-bold tracking-wider" style={{ fontFamily: 'system-ui, sans-serif' }}>
                  <span className="text-[#0d9488]">SAR</span>
                </div>
              </div>
            </div>

            {/* Navigation Links */}
            <div className="hidden lg:flex items-center gap-8 text-sm font-medium">
              <a href="#" className="text-gray-700 hover:text-[#0d9488] transition-colors">عن سار</a>
              <a href="#" className="text-gray-700 hover:text-[#0d9488] transition-colors">سافر مع سار</a>
              <a href="#" className="text-gray-700 hover:text-[#0d9488] transition-colors">شحن</a>
              <a href="#" className="text-gray-700 hover:text-[#0d9488] transition-colors">التطوير العقاري</a>
              <a href="#" className="text-gray-700 hover:text-[#0d9488] transition-colors">أساسات</a>
            </div>

            {/* Right Side */}
            <div className="flex items-center gap-4">
              <a href="#" className="text-sm text-gray-700 hover:text-[#0d9488] transition-colors">تسجيل الدخول</a>
              <button className="px-4 py-2 rounded-md bg-[#0d9488] text-white text-sm hover:bg-[#0f766e] transition-colors">
                إنشاء حساب جديد
              </button>
              <button className="text-sm text-gray-700 hover:text-[#0d9488] transition-colors">
                En
              </button>
            </div>
          </div>
        </div>
      </nav>
    </header>
  )
}

