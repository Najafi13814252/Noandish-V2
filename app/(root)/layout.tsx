import Footer from '@/components/custom/footer'
import Navbar from '@/components/custom/navbar-templates/navbar'
import { CardSliderProvider } from '@/context/card-slider-context'

function MainLayout({ children }: LayoutProps<"/">) {
  return (
    <div className='mx-20 pb-10' >
      <Navbar />
      
      <CardSliderProvider>
        <main>
          {children}
        </main>
      </CardSliderProvider>

      <Footer />
    </div>
  )
}

export default MainLayout