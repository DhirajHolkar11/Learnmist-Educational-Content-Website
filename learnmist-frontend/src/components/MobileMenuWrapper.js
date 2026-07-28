"use client"

import { useState, useEffect } from "react"
import { usePathname } from "next/navigation"
import Sidebar from "@/components/Sidebar"
import AdSpace from "@/components/AdSpace"
import ContentArea from "@/components/ContentArea"
import "@/styles/concept-page-details.css"

export default function MobileMenuWrapper({ lessons, topic, subject, currentLesson }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const pathname = usePathname()

  // Auto close sidebar when user clicks a lesson link
  useEffect(() => {
    setSidebarOpen(false)
  }, [pathname])

  // Block body scroll when sidebar is open on mobile
  useEffect(() => {
    if (sidebarOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => { document.body.style.overflow = "" }
  }, [sidebarOpen])

  return (
    <div className="layout">

      {/* Mobile top bar - hidden on desktop via CSS */}
      <div className="mobile-topbar">
        <button
          className="hamburger-btn"
          onClick={() => setSidebarOpen(true)}
          aria-label="Open menu"
        >
          ☰
        </button>
        {/* <span className="mobile-topic-title">{topic}</span> */}
      </div>

      {/* Dark overlay behind slide-in sidebar */}
      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Slide-in sidebar for mobile - hidden on desktop via CSS */}
      <div className={`mobile-sidebar ${sidebarOpen ? "open" : ""}`}>
        <button
          className="close-btn"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close menu"
        >
          ✕
        </button>
        <Sidebar lessons={lessons} topic={topic} subject={subject} />
      </div>

      {/* Desktop sidebar - hidden on mobile via CSS */}
      <aside className="sidebar">
        <Sidebar lessons={lessons} topic={topic} subject={subject} />
      </aside>

      {/* Content area */}
      <main className="content">
        <ContentArea lesson={currentLesson} />
      </main>

      {/* Ad space - hidden on mobile via CSS */}
      <aside className="ads">
        <AdSpace />
      </aside>

    </div>
  )
}