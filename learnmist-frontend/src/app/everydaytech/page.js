// import Link from "next/link"
// import Image from "next/image"
// import { sanityClient } from "@/lib/sanityClient"
// import { urlFor } from "@/lib/sanityImage"
// import "@/styles/everyday-tech.css"

// export const metadata = {
//   title: "Everyday Tech | LearnMist",
//   description: "Technology explained in simple language."
// }

// export default async function EverydayTechPage() {

//   const posts = await sanityClient.fetch(`
//     *[_type == "technologyFact"]
//     | order(publishedAt desc){
//       _id,
//       title,
//       excerpt,
//       "slug": slug.current,
//       featuredImage
//     }
//   `)

//   return (
//     <main className="everyday-tech-page">

//       <h1 className="everyday-tech-heading">
//         Everyday Tech
//       </h1>

//       <p className="everyday-tech-description">
//         Simple explanations of everyday technology that you use every day.
//       </p>

//       <div className="technology-posts">

//         {posts.map((post) => (

//           <Link
//             key={post._id}
//             href={`/everydaytech/${post.slug}`}
//             className="technology-card"
//           >

//             <div className="technology-card-image">

//               {post.featuredImage ? (

//                 <Image
//                   src={urlFor(post.featuredImage).url()}
//                   alt={post.title}
//                   width={220}
//                   height={140}
//                 />

//               ) : (

//                 <div className="image-placeholder">
//                   No Image
//                 </div>

//               )}

//             </div>

//             <div className="technology-card-content">

//               <h2>{post.title}</h2>

//               <p>{post.excerpt}</p>

//             </div>

//           </Link>

//         ))}

//       </div>

//     </main>
//   )
// }





export default function(){
    return(
        <div>hello</div>
    )
}

//////