import Header from "./Header";
import Footer from "./Footer";
import "./HeaderFooter.css";

function Layout({ children, cartCount = 0 }) {
  return (
    <>
      <Header cartCount={cartCount} />

      <main className="main-content">
        {children}
      </main>

      <Footer />
    </>
  );
}

export default Layout;