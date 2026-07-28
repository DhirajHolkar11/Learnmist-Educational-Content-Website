

"use client"
import { PortableText } from "@portabletext/react"
import dynamic from "next/dynamic"
import "../styles/content-area.css"
import {urlFor} from "@/lib/sanityImage"

const CodeBlock = dynamic(()=>import("./CodeBlock"),{
  ssr:false
})

const components = {
  types: {
    code:CodeBlock,

    


    image: ({ value }) => {
    return (

    <figure className="lesson-image-container">

    {value.source &&(

      <figcaption className="lesson-image-source">
      image: {value.caption}
      </figcaption>
    )}

      <img
        src={urlFor(value).url()}
        alt={value.alt || ""}
        className="lesson-image"
      />

    {value.source &&(

        <figcaption className="lesson-image-source">
        source: {value.source}
      </figcaption>
    )}
      
    </figure>

    )
    },


    // ✅ ADD THIS
    table: ({ value }) => {
      return (
        <table>
          <tbody>
            {value.rows.map((row, i) => (
              <tr key={i}>
                {row.cells.map((cell, j) => (
                  <td key={j}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )
    }

  }
}

export default function ContentArea({ lesson }) {
  if (!lesson) return null

  return (
    <main className="content-area">
      {/* <div className="lesson-title">{lesson.title}</div> */}
      <PortableText
        value={lesson.content}
        components={components}
      />
    </main>
  )
}





