import { useEffect, useMemo, useState } from "react";
import { Form } from "react-bootstrap";
import SEO from "../components/SEO";
import ProductGrid from "../components/ProductGrid";
import SearchBar from "../components/SearchBar";
import Pagination from "../components/Pagination";
import useProducts from "../hooks/useProducts";

const PAGE_SIZE = 8;

export default function Products({ categoryFilter = "" }) {
  const { products, loading, error } = useProducts();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(categoryFilter);
  const [page, setPage] = useState(1);
  const filtered = useMemo(() => products.filter((product) => {
    const query = search.trim().toLocaleLowerCase("es");
    const matchesText = !query || [product.nombre, product.marca, product.categoria].some((value) => value?.toLocaleLowerCase("es").includes(query));
    return matchesText && (!category || product.categoria === category);
  }), [products, search, category]);
  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  useEffect(() => setCategory(categoryFilter), [categoryFilter]);
  useEffect(() => setPage(1), [search, category]);
  useEffect(() => {
    if (totalPages && page > totalPages) setPage(totalPages);
  }, [page, totalPages]);

  return (
    <>
      <SEO title={category ? `${category} | HardStore` : "Productos | HardStore"} description="Explorá discos HDD, SSD SATA, SSD NVMe, discos externos y accesorios en HardStore." />
      <section className="catalog-page">
        <div className="page-heading"><span className="eyebrow">CATÁLOGO HARDSTORE</span><h1>{category || "Todos los productos"}</h1><p>Almacenamiento para cada necesidad, con asesoramiento experto.</p><small className="price-reference">Precios relevados el 29/11/2026. USD convertido con dólar oficial vendedor BNA: $1.625 (27/11/2026).</small></div>
        <div className="catalog-toolbar"><SearchBar value={search} onChange={setSearch} /><Form.Select aria-label="Filtrar por categoría" className="category-select" value={category} onChange={(event) => setCategory(event.target.value)}><option value="">Todas las categorías</option>{["Discos HDD", "SSD SATA", "SSD NVMe", "Discos Externos", "Accesorios"].map((item) => <option key={item}>{item}</option>)}</Form.Select></div>
        <div className="results-caption">{filtered.length} {filtered.length === 1 ? "producto" : "productos"}</div>
        <ProductGrid products={pageItems} loading={loading} error={error} />
        {!loading && !error && <Pagination page={page} totalPages={totalPages} onChange={setPage} />}
      </section>
    </>
  );
}
