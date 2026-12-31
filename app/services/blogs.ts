const blogs = [
  {
    id: 1,
    title: "Learning Next.js",
    author: "Wasee",
    url: "https://example.com/nextjs",
    likes: 5,
  },
  {
    id: 2,
    title: "learning again",
    author: "wasee again",
    url: "https://exampletwo.com/nextjs",
    likes: 7,
  },
  {
    id: 3,
    title: "learning again and again",
    author: "wasee again and again",
    url: "https://examplethree.com/nextjs",
    likes: 100,
  },
  {
    id: 4,
    title: "learning again and again and again",
    author: "wasee again and again and again",
    url: "https://examplefour.com/nextjs",
    likes: 101,
  },
]

export const getBlogs = () => {
  return blogs
}