'use client'

import { Cookie } from 'lucide-react'

export function OpenCookieSettingsButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event('awang:open-cookie-settings'))}
      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#CC0000] hover:bg-[#A30000] text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
    >
      <Cookie size={16} />
      Manage Cookie Settings
    </button>
  )
}
