


import MobileMenuWrapper from "@/components/MobileMenuWrapper"
import '@/styles/concept-page-details.css'
import { sanityClient } from "@/lib/sanityClient"

export default async function LessonPage({ params }) {
  const { subject, topic, lesson } = await params

  const lessons = await sanityClient.fetch(`
    *[_type == "lesson" && topic->slug.current == $topic]
    | order(order asc){
      _id,
      title,
      "slug": slug.current,
      parentLesson->{ _id, title }
    }
  `, { topic })

  console.log(topic);
  console.log(lesson);

  const currentLesson = await sanityClient.fetch(`
    *[_type == "lesson" &&
      topic->slug.current == $topic
      && !(_id in path("drafts.**"))
      && slug.current == $lesson][0]{
        title,
        content
      }
  `, { topic, lesson })

  console.log(currentLesson)

  return (
    <MobileMenuWrapper
      lessons={lessons}
      topic={topic}
      subject={subject}
      currentLesson={currentLesson}
    />
  )
}