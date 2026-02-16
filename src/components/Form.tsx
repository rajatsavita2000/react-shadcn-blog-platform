import { useBlog } from "@/shared/BlogContext";
import type { Blog } from "@/types/allTypes";
import { useEffect, useState, type FC } from "react";
import { Button } from "./ui/button";
import { DatePicker } from "./ShadCn/DatePicker";
// import { Label } from "@/components/ui/label";

interface BlogProps {
  existingBlog: Blog | null;
  closeModal: () => void;
}

const Form: FC<BlogProps> = ({ existingBlog, closeModal }) => {
  const { addBlog, updateBlog } = useBlog();
  const [title, setTitle] = useState(existingBlog ? existingBlog.title : "");
  const [description, setDescription] = useState(
    existingBlog ? existingBlog.description : ""
  );
  const [image, setImage] = useState(existingBlog ? existingBlog.image : "");
  const [time, setTime] = useState(existingBlog ? existingBlog.time : "");

  const handleSubmit = () => {
    const blog: Blog = {
      id: existingBlog ? existingBlog.id : Date.now(),
      title,
      description,
      image,
      time,
    };

    if (existingBlog) {
      updateBlog(blog);
    } else {
      addBlog(blog);
    }

    closeModal();
  };

  useEffect(() => {
    if (existingBlog) {
      setTitle(existingBlog.title);
      setDescription(existingBlog.description);
      setImage(existingBlog.image);
      setTime(existingBlog.time);
    }
  }, [existingBlog]);

  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-lg">
        {existingBlog ? "Edit Blog" : "Add Blog"}
      </h3>

      <input
        type="text"
        name="title"
        placeholder="Enter Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full border border-neutral-200 p-2 rounded-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-black"
      />

      {/* <div className="flex flex-col gap-3">
        <Label htmlFor="date" className="px-1">
          Date of birth
        </Label> */}
      <input
        type="text"
        name="title"
        placeholder="Enter ImageURL"
        value={image}
        onChange={(e) => setImage(e.target.value)}
        className="w-full border border-neutral-200 p-2 rounded-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-black"
      />
      {/* </div> */}

      <textarea
        placeholder="Enter Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="w-full border border-neutral-200 p-2 rounded-sm shadow-sm px-4 py-2  focus:outline-none focus:ring-2 focus:ring-black resize-none h-32"
      />

      <DatePicker setTime={setTime} />

      <section className="flex justify-end gap-2 pt-4">
        {/* <Button className="bg-white text-black shadow hover:text-">Cancel</Button> */}
        <Button
          className="bg-white text-black shadow hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
          onClick={closeModal}
        >
          Cancel
        </Button>

        <Button className="cursor-pointer" onClick={handleSubmit}>
          {existingBlog ? "Update" : "Add Blog"}
        </Button>
      </section>
    </div>
  );
};

export default Form;
