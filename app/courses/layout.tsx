import Footer from "@/components/custom/footer"
import Navbar from "@/components/custom/navbar-templates/navbar"
import { ReactNode } from "react"

function CoursesLayout({ children }: { children: ReactNode }) {
    return (
        <div className='mx-20 pb-10'>
            <Navbar />

            <main className="pb-20 max-w-6xl mx-auto">
                {children}
            </main>

            <Footer />
        </div>
    )
}

export default CoursesLayout