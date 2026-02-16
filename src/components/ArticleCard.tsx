import type { Blog } from "@/types/allTypes";
import { CiEdit } from "react-icons/ci";
import { FaBookmark } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { CardDescription, CardHeader, CardTitle } from "./ui/card";

interface ArticleCardProps {
  article: Blog;
  onDelete: () => void;
  onEdit: (blog: Blog) => void;
}

const ArticleCard = ({ article, onDelete, onEdit }: ArticleCardProps) => {
  return (
    <div className="flex flex-1 gap-4 p-5 w-full  rounded-sm shadow-md hover:shadow-xl transition-all border border-neutral-200 bg-white">
      {/* Left Image */}
      <div className="h-32 w-44 overflow-hidden rounded-xl">
        <img
          src={article.image}
          alt={article.title}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Content Area */}
      <div className="flex flex-col justify-between flex-1">
        {/* Title & Description */}
        <div className="space-y-1 p-3">
          <CardHeader className="p-0 space-y-2  ">
            <CardTitle>{article.title}</CardTitle>
            <CardDescription>{article.description}</CardDescription>
          </CardHeader>
        </div>

        {/* Footer Row */}
        <div className="flex justify-between items-center mt-4">
          <p className="text-xs text-gray-400">{article.time}</p>

          <div className="flex gap-3 text-gray-500 text-lg">
            {/* Bookmark (yellow) */}
            <button
              onClick={() => {}}
              className="
                p-2 px-[9px] border border-neutral-200 rounded-full shadow
                transition-all duration-200
                hover:text-yellow-500
                hover:bg-yellow-100
                hover:shadow-yellow-200
                hover:border-yellow-300
              "
            >
              <FaBookmark size={16} />
            </button>

            {/* Edit (blue) */}
            <button
              onClick={() => onEdit(article)}
              className="
                p-2 border border-neutral-200 rounded-full shadow
                transition-all duration-200
                hover:text-blue-500
                hover:bg-blue-100
                hover:shadow-blue-300
                hover:border-blue-300
              "
            >
              <CiEdit size={18} />
            </button>

            {/* Delete (red) */}
            <button
              onClick={onDelete}
              className="
                p-2 border border-neutral-200 rounded-full shadow
                transition-all duration-200
                hover:text-red-500
                hover:bg-red-100
                hover:shadow-red-300
                hover:border-red-300
              "
            >
              <MdDelete size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArticleCard;

// import type { Blog } from "@/types/allTypes";
// import { CiEdit } from "react-icons/ci";
// import { FaBookmark } from "react-icons/fa";
// import { MdDelete } from "react-icons/md";

// interface ArticleCardProps {
//   key: number;
//   article: Blog;
//   onDelete: () => void;
//   onEdit: (blog: Blog) => void;
// }

// const ArticleCard = ({ key, article, onDelete, onEdit }: ArticleCardProps) => {
//   return (
//     <div
//       key={key}
//       className="p-4 rounded-sm shadow hover:shadow-xl flex border border-neutral-200"
//     >
//       <div className="img-container h-28 w-40 bg-gray-400 overflow-hidden rounded-sm">
//         <img className="cover w-full" src={article.image} alt={article.title} />
//       </div>
//       <div className="flex flex-1 flex-col h-auto bg-amber-200 text-black p-2 pl-6 space-y-1">
//         <h3 className="text-xl text-gray-700 font-sm">{article.title}</h3>
//         <p>{article.description}</p>
//         <div className="flex justify-between">
//           <p>{article.time}</p>
//           <div className="flex gap-1 items-center">
//             <FaBookmark />
//             <CiEdit />
//             <MdDelete />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ArticleCard;
