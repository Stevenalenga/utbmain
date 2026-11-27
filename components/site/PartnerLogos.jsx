export default function PartnerLogos({ brands }) {
  return (
    <div className="partner-logos">
      {brands.map((brand) => (
        <a
          key={brand.href}
          className="partner-logo"
          href={brand.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src={brand.logo} alt="" />
          <span>{brand.name}</span>
        </a>
      ))}
    </div>
  );
}
