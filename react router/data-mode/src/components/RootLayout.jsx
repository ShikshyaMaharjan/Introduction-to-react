import Header from "./Haeder";
import Foooter from "./Footer";
import { Outlet } from "react-router";

export default function RootLayout() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Foooter />
    </>
  );
}