import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Button, Col, Row } from "react-bootstrap";
import { FaArrowRight, FaDatabase, FaHdd, FaMicrochip } from "react-icons/fa";
import SEO from "../components/SEO";
import HeroSection from "../components/HeroSection";
import ProductGrid from "../components/ProductGrid";
import useProducts from "../hooks/useProducts";

const categories = [
  { title: "Discos HDD", detail: "Capacidad para todo", icon: <FaHdd />, slug: "Discos HDD" },
  { title: "SSD NVMe", detail: "Velocidad sin límites", icon: <FaMicrochip />, slug: "SSD NVMe" },
  { title: "Discos Externos", detail: "Llevá tus datos", icon: <FaDatabase />, slug: "Discos Externos" },
];

export default function Home() {
  const { products, loading, error } = useProducts();
  const [featured, setFeatured] = useState(0);
  const featuredProducts = useMemo(() => products.slice(featured, featured + 4), [products, featured]);

  return (
    <>
      <SEO />
      <HeroSection />
      <section className="section-block category-section">
        <div className="section-heading"><div><span className="eyebrow">ENCONTRÁ LO QUE BUSCÁS</span><h2>Explorá por categoría</h2></div><Link to="/productos" className="text-link">Ver catálogo <FaArrowRight /></Link></div>
        <Row className="g-3">{categories.map((category) => <Col key={category.slug} md={4}><Link className="category-tile" to={`/categorias/${encodeURIComponent(category.slug)}`}><span className="category-icon">{category.icon}</span><span><strong>{category.title}</strong><small>{category.detail}</small></span><FaArrowRight className="category-arrow" /></Link></Col>)}</Row>
      </section>
      <section className="section-block">
        <div className="section-heading"><div><span className="eyebrow">SELECCIÓN HARDSTORE</span><h2>Productos destacados</h2></div><Button variant="outline-light" className="carousel-control" onClick={() => setFeatured((current) => current + 4 >= products.length ? 0 : current + 4)} aria-label="Ver otros productos"><FaArrowRight /></Button></div>
        <ProductGrid products={featuredProducts} loading={loading} error={error} />
      </section>
    </>
  );
}
