import { getAllCourses } from '@/data/courses'
import CardSlider from './card-slider'

async function PopularCourses() {
    const courses = await getAllCourses()
    return (
        <CardSlider courses={courses} />
    )
}

export default PopularCourses