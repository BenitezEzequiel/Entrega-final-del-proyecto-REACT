import { Link } from "react-router-dom";
import { Button } from "react-bootstrap";
import { FaArrowRight, FaHdd } from "react-icons/fa";
import nvmeDrive from "../assets/nvme-drive.svg";

export default function HeroSection() {
  return (
    <section className="hero-section">
      <div className="hero-copy">
        <span className="eyebrow"><span className="status-dot" /> TECNOLOGÍA QUE VIAJA CON VOS</span>
        <h1>Tu mundo.<br /><span>Más espacio.</span></h1>
        <p>Almacenamiento confiable para cada destino. Encontrá el disco ideal antes de tu próximo viaje.</p>
        <div className="hero-actions">
          <Button as={Link} to="/productos" className="button-primary">Explorar productos <FaArrowRight /></Button>
          <span className="hero-location"><FaHdd /> Local en aeropuerto de Ezeiza</span>
        </div>
      </div>
      <div className="hero-art" aria-hidden="true">
        <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
        <div className="hero-drive"><img src={nvmeDrive} alt="" /><span>HARDSTORE</span></div>
        <span className="hero-spec spec-one">NVMe Gen 4</span><span className="hero-spec spec-two">Hasta 7.450 MB/s</span>
      </div>
      <div className="hero-index">01 <span>/ 03</span></div>
    </section>
  );
}
