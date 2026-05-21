import React from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function MainLayout({ children }) {
  return (
    <div className="flex flex-col min-h-screen" style={{ background: 'linear-gradient(180deg, #EFF6FF 0%, #DCF1FD 100%)' }}>
      <Header />

      <main className="flex-1 mx-auto w-full py-5 px-2 sm:px-4" style={{ maxWidth: '960px' }}>
        {children}
      </main>

      <Footer />
    </div>
  )
}
