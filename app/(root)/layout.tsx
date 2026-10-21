import Navbar from '@/components/custom/navbar-templates/navbar'
import { CardSliderProvider } from '@/context/card-slider-context'
import React from 'react'

function MainLayout({ children }: LayoutProps<"/">) {
  return (
    <div>
      <Navbar />
      
      <CardSliderProvider>
        <main className='mx-20'>
          {children}
        </main>
      </CardSliderProvider>
    </div>
  )
}

export default MainLayout