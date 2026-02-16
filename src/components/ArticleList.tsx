import { useBlog } from "@/shared/BlogContext";
import ArticleCard from "./ArticleCard";
import type { Blog } from "@/types/allTypes";

interface ArticleListProps {
  editBlog: (blog: Blog) => void;
}

const ArticleList = ({ editBlog }: ArticleListProps) => {
  const { blogs, deleteBlog } = useBlog();

  return (
    <div className="flex flex-col items-center gap-4 w-full  h-auto p-4 ">
      {blogs.map((blog) => (
        <ArticleCard
          key={blog.id}
          article={blog}
          onDelete={() => deleteBlog(blog.id)}
          onEdit={(blog: Blog) => editBlog(blog)}
        />
      ))}
    </div>
  );
};

export default ArticleList;
