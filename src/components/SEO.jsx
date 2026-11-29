import { Helmet } from "react-helmet-async";

export default function SEO({ title = "HardStore | Discos Rígidos y SSD", description = "Encontrá discos HDD, SSD y accesorios de almacenamiento en HardStore, aeropuerto de Ezeiza.", keywords = "discos rígidos, SSD, NVMe, almacenamiento, Ezeiza" }) {
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
    </Helmet>
  );
}
