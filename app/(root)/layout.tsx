import Navbar from '@/components/custom/navbar-templates/navbar'
import React from 'react'

function MainLayout({ children }: LayoutProps<"/">) {
  return (
    <div>
        <Navbar />

        <main>
            {children}
        </main>
    </div>
  )
}

export default MainLayout