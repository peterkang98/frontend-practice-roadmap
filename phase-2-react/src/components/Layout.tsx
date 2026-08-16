import { Outlet, useLocation, useNavigate } from "react-router";
import { Button } from "./Button.tsx";

export default function Layout() {
  const navigate = useNavigate();
  const location = useLocation();

  const isWritingPage = location.pathname === '/posts/new';

  return (
    <>
      <header
        className="flex justify-between items-center border-b-gray-200 border-b px-5 py-3 lg:px-8"
      >
        <span className={"text-xl font-semibold"}>커뮤니티 게시판</span>
        {!isWritingPage &&
          <Button
            label={"+ 글쓰기"} classNames={"bg-blue-500"}
            onClick={() => navigate("/posts/new")}
          />
        }
      </header>

      <main className={"px-5 lg:px-8 py-3"}>
        <Outlet />
      </main>

      <footer className="lg:flex lg:justify-between lg:items-center px-5 lg:px-8 py-3 text-sm text-gray-400
       border-t-gray-200 border-t"
      >
        <p>© 2026 커뮤니티 게시판</p>
        <p>제작: 강동현 · peterkang98@gmail.com</p>
      </footer>
    </>
  );
}