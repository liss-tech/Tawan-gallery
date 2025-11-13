import * as React from "react"
import { useState } from "react"
import { StaticImage } from "gatsby-plugin-image"

const photos = [
  { id: 1, src: "../images/dog/tawan1.jpg", title: "Tawan", alt: "Dog Tawan" },
  {
    id: 2,
    src: "../images/dog/tawan2.jpg",
    title: "Tawan smiling",
    alt: "Tawan smiling",
  },
]

const IndexPage = () => {
  const [likes, setLikes] = useState({})
  const [comments, setComments] = useState({})

  const addLike = id => {
    setLikes(prevLikes => ({
      ...prevLikes,
      [id]: (prevLikes[id] || 0) + 1,
    }))
  }

  const addComment = (id, comment) => {
    setComments(prevComments => ({
      ...prevComments,
      [id]: [...(prevComments[id] || []), comment],
    }))
  }

  return (
    <main style={{ padding: "2rem", fontFamily: "Arial, sans-serif" }}>
      <h1>🦊 Welcome to Tawan's Photo Gallery</h1>
      {photos.map(photo => (
        <div key={photo.id} style={{ marginBottom: "2rem" }}>
          <img
            src={photo.src}
            alt={photo.title}
            style={{ maxWidth: "400px", borderRadius: "8px" }}
          />
          <h3>{photo.title}</h3>
          <button onClick={() => addLike(photo.id)}>
            ❤️ {likes[photo.id] || 0} Likes
          </button>
          <div style={{ marginTop: "1rem" }}>
            <input
              type="text"
              placeholder="Add a comment..."
              onKeyDown={e => {
                if (e.key === "Enter" && e.target.value.trim()) {
                  addComment(photo.id, e.target.value)
                  e.target.value = ""
                }
              }}
            />
            <ul>
              {(comments[photo.id] || []).map((c, i) => (
                <li key={i}>{c}</li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </main>
  )
}

export default IndexPage

export const Head = () => <title>Tawan’s Gallery</title>
