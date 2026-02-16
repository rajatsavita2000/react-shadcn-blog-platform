import type { Blog } from "@/types/allTypes";
import { useContext, useState, type FC, type ReactNode } from "react";
import { createContext } from "react";

export interface BlogContextType {
  blogs: Blog[];
  addBlog: (blog: Blog) => void;
  deleteBlog: (id: number) => void;
  updateBlog: (blog: Blog) => void;
}

export const BlogContext = createContext<BlogContextType>({
  blogs: [],
  addBlog: () => {},
  deleteBlog: () => {},
  updateBlog: () => {},
});

export const BlogProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const [blogs, setBlogs] = useState<Blog[]>([]);

  const addBlog = (blog: Blog) => {
    setBlogs((prev) => [...prev, blog]);
  };

  const deleteBlog = (id: number) => {
    // blogs.filter((blog) => blog.id === id);
    setBlogs((prev) => prev.filter((blog) => blog.id !== id));
  };

  const updateBlog = (updateBlog: Blog) => {
    // blogs.map((blog) => (blog.id === updateBlog.id ? updateBlog : blog));
    setBlogs((prev) =>
      prev.map((blog) => (blog.id === updateBlog.id ? updateBlog : blog))
    );
  };
  return (
    <BlogContext.Provider value={{ blogs, addBlog, deleteBlog, updateBlog }}>
      {children}
    </BlogContext.Provider>
  );
};

export const useBlog = () => {
  const context: BlogContextType = useContext(BlogContext);
  if (!context) throw new Error("Use this inside BlogProvider");
  return context;
};
