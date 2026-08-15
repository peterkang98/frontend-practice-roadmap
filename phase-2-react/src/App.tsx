import './App.css'
import { Route, Routes } from "react-router";
import PostListPage from "./pages/PostListPage.tsx";
import PostFormPage from "./pages/PostFormPage.tsx";
import Layout from "./components/Layout.tsx";

function App() {

  return (
    <Routes>
      <Route path={"/"} element={<Layout />}>
        <Route index element={<PostListPage />} />
        <Route path={"posts/new"} element={<PostFormPage />} />
        <Route path={"posts/"} element={<PostListPage />} />
      </Route>
    </Routes>
  )
}

export default App
