// import { sanityClient } from "@/lib/sanityClient"
// import ContentArea from "@/components/ContentArea"
// import AdSpace from "@/components/AdSpace"
// import "@/styles/everyday-tech-details.css"

// export async function generateMetadata({ params }) {
//   const { slug } = await params

//   const post = await sanityClient.fetch(
//     `
//     *[_type == "technologyFact" && slug.current == $slug][0]{
//       title,
//       excerpt
//     }
//     `,
//     { slug }
//   )

//   if (!post) {
//     return {
//       title: "Article Not Found"
//     }
//   }

//   return {
//     title: `${post.title} | Everyday Tech`,
//     description: post.excerpt
//   }
// }

// export default async function TechnologyFactPage({ params }) {

//   const { slug } = await params

//   const post = await sanityClient.fetch(
//     `
//     *[_type == "technologyFact"
//       && slug.current == $slug
//       && !(_id in path("drafts.**"))][0]{
//         title,
//         content
//       }
//     `,
//     { slug }
//   )

//   if (!post) {
//     return (
//       <div className="technology-not-found">
//         Article not found.
//       </div>
//     )
//   }

//   return (

//     <div className="technology-layout">

//       <aside className="technology-left-ad">
//         <AdSpace />
//       </aside>

//       <main className="technology-content">

//         <h1 className="technology-title">
//           {post.title}
//         </h1>

//         <ContentArea lesson={post} />

//       </main>

//       <aside className="technology-right-ad">
//         <AdSpace />
//       </aside>

//     </div>

//   )
// }



export default function(){
    return(
        <div>hello</div>
    )
}

///////////////////////