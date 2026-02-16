import { useState } from "react";
import Navigation from "./components/Navigation";

// import PeopleToFollow from "./components/PeopleToFollow";
// import { DataTableDemo } from "./components/ShadCn/TableShadCn";
import { FollowedBox } from "./components/ShadCn/TeamMembers";
import TopicsList from "./components/TopicsList";
import TrendsList from "./components/TrendsList";
import { Button } from "./components/ui/button";
import { BlogProvider } from "./shared/BlogContext";
import { MdOutlineAddCircleOutline } from "react-icons/md";

import type { Blog } from "./types/allTypes";
import Modal from "./components/Modal";
import Form from "./components/Form";
import ArticleList from "./components/ArticleList";

const App = () => {
  const [isModalOpen, setModalOpen] = useState(false);
  const [isEditingBlog, setEditingBlog] = useState<null | Blog>(null);

  const openModalForNewBlog = () => {
    setModalOpen(true);
    setEditingBlog(null);
  };

  const openModalForExistingBlog = (blog: Blog) => {
    setModalOpen(true);
    setEditingBlog(blog);
  };

  return (
    <BlogProvider>
      <Navigation />

      <div className="flex justify-center gap-4 p-8">
        <div className="flex flex-col p-6 gap-8 items-center w-full border border-neutral-200 rounded-sm shadow">
          <Button className="cursor-pointer" onClick={openModalForNewBlog}>
            <MdOutlineAddCircleOutline />
            <span>Add Blog</span>
          </Button>

          {/* Article List */}
          <ArticleList editBlog={openModalForExistingBlog} />

          {/* Modal Code */}
          {isModalOpen && (
            <Modal closeModal={() => setModalOpen(false)}>
              <Form
                existingBlog={isEditingBlog}
                closeModal={() => setModalOpen(false)}
              />
            </Modal>
          )}
        </div>

        {/* Main Area */}

        <div className="w-[40%]">
          {/* <PeopleToFollow /> */}
          {/* <DataTableDemo /> */}
          <FollowedBox />
          <TrendsList />
          <TopicsList />
        </div>
      </div>
    </BlogProvider>
  );
};

export default App;
