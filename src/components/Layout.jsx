import { Container } from "react-bootstrap";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Layout({ children }) {
  return (
    <>
      <Navbar />
      <main className="page-main"><Container>{children}</Container></main>
      <Footer />
    </>
  );
}
