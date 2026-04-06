import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";

// --- Admin Pages ---
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Media from "./pages/Media";
import Posts from "./pages/Posts";
import CreatePost from "./pages/CreatePost";
import EditPost from "./pages/EditPost";
import Pages from "./pages/Pages";
import CreatePage from "./pages/CreatePage";
import EditPage from "./pages/EditPage";
import Contacts from "./pages/Contacts";
import Modules from "./pages/Modules";
import Users from "./pages/Users";
import Categories from "./pages/Categories";
import Tags from "./pages/Tags";
import PostView from "./pages/PostView";
import CommonComponentBuilder from "./components/CommonComponentManager";
import ComponentViewer from "./components/ComponentViewer";

// --- Public Pages ---
import PublicPage from "./pages/PublicPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* --- Admin Authentication --- */}
        <Route path="/admin" element={<Login />} />

        {/* --- Protected Admin Routes --- */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="media" element={<Media />} />
          <Route path="posts" element={<Posts />} />
          <Route path="posts/create" element={<CreatePost />} />
          <Route path="posts/edit/:id" element={<EditPost />} />
          <Route path="posts/view/:slug" element={<PostView />} />
          <Route path="pages" element={<Pages />} />
          <Route path="pages/create" element={<CreatePage />} />
          <Route path="pages/edit/:id" element={<EditPage />} />
          <Route path="contacts" element={<Contacts />} />
          <Route path="modules" element={<Modules />} />
          <Route path="users" element={<Users />} />
          <Route path="categories" element={<Categories />} />
          <Route path="tags" element={<Tags />} />
          <Route path="commoncomp" element={<CommonComponentBuilder />} />
          <Route path="components/view/:id" element={<ComponentViewer />} />
        </Route>

        {/* --- Public Routes --- */}
        <Route path="/" element={<PublicPage />} />
        <Route path="/:slug" element={<PublicPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
