import performanceChart from "../assets/disk-performance.svg";

export default function PerformanceSection() {
  return (
    <section className="section-block performance-section" aria-labelledby="performance-title">
      <div className="section-heading">
        <div>
          <span className="eyebrow">ELEGÍ SEGÚN TU RITMO</span>
          <h2 id="performance-title">Rendimiento de un vistazo</h2>
        </div>
      </div>
      <div className="performance-panel">
        <img
          src={performanceChart}
          alt="Comparación aproximada de lectura: HDD SATA hasta 200 MB/s, SSD SATA hasta 550 MB/s y SSD NVMe PCIe Gen 4 desde 7.000 MB/s."
          loading="lazy"
        />
      </div>
      <p className="performance-note">
        Las velocidades son referenciales y dependen del modelo, la conexión y el equipo.
      </p>
    </section>
  );
}
