import { title } from "process"

const blogs = [
  {
    id: 1,
    title: "Learning Next.js",
    author: "Wasee",
    url: "https://nextjs.org/docs",
    likes: 5,
  },
  {
    id: 2,
    title: "learning again",
    author: "wasee again",
    url: "https://react.dev",
    likes: 7,
  },
  {
    id: 3,
    title: "learning again and again",
    author: "wasee again and again",
    url: "https://developer.mozilla.org",
    likes: 100,
  },
  {
    id: 4,
    title: "learning again and again and again",
    author: "wasee again and again and again",
    url: "https://www.typescriptlang.org",
    likes: 101,
  },
]

export const getBlogs = () => {
  return blogs
}
let nextId = 5

export const addBlog = (title: string, author: string, url: string) => {
  blogs.push({ id: nextId++, title, author, url, likes: 0 })
}
export const getBlogById = (id: number) => {
  return blogs.find((blog) => blog.id === id)
}
export const likeBlog = (id: number) => {
  const blog = blogs.find((blog) => blog.id === id)
  if (blog) {
    blog.likes = blog.likes + 1 
  }
}