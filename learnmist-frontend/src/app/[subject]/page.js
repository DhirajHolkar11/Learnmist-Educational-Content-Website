

import TopicCategoryCardsLayout from "@/components/TopicCategoryCardsLayout"
import Banner from "@/components/Banner"


export default async function Home({params}) {

  const {subject} = await params;

  return (
    <>

      <Banner/>

      <TopicCategoryCardsLayout subject={subject}/>

    </>
  )
}