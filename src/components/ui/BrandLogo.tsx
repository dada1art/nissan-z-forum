import { Link } from 'react-router-dom';

/** ZLINE word mark: the Z is accent red, with a thin red slash (spec 1.1). */
export function BrandLogo() {
  return (
    <Link to="/" className="brand" aria-label="ZLINE home. Every Z. One community.">
      <span className="brand-z" aria-hidden="true">
        Z
      </span>
      <span aria-hidden="true">LINE</span>
      <span className="brand-slash" aria-hidden="true" />
    </Link>
  );
}
