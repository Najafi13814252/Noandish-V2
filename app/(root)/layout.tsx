import Navbar from '@/components/custom/navbar-templates/navbar'
import React from 'react'

function MainLayout({ children }: LayoutProps<"/">) {
  return (
    <div>
        <Navbar />

        <main className='mx-20'>
            {children}
        </main>
    </div>
  )
}

export default MainLayout