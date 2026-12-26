import { Link } from "react-router-dom";

function LeftSection({ imageUrl, productName, productDescription }) {
  const actionLinks = [
    { label: "Try Demo", to: "#", className: "text-decoration-none" },
    { label: "Learn More", to: "#", className: "text-decoration-none ms-10" },
  ];

  const storeBadges = [
    {
      src: "media/images/googlePlayBadge.svg",
      alt: "Google Play Logo",
      to: "#",
      className: "me-5",
    },
    {
      src: "media/images/appStoreBadge.svg",
      alt: "App Store Logo",
      to: "#",
      className: "",
    },
  ];

  return (
    <div className="container mt-12 border-top px-3 py-4 md:p-5">
      <div className="row mt-5">
        <div className="col-12 lg:col-5 p-3 md:p-4 lg:p-5 mb-4 lg:mb-0 text-center">
          <img src={imageUrl} alt={productName} className="img-fluid w-75" />
        </div>
        <div className="col-12 lg:col-7">
          <h1 className="text-center">{productName}</h1>
          <p className="mt-5">{productDescription}</p>
          <div className="d-flex align-items-center flex-column flex-wrap">
            <div className="d-flex flex-wrap justify-content-center gap-3 mb-4 md:mb-5">
              {actionLinks.map((link) => (
                <Link key={link.label} to={link.to} className={link.className}>
                  {link.label}{" "}
                  <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
                </Link>
              ))}
            </div>
            <div className="d-flex flex-wrap justify-content-center align-items-center gap-3">
              {storeBadges.map((badge) => (
                <Link key={badge.alt} to={badge.to} className={badge.className}>
                  <img src={badge.src} alt={badge.alt} className="img-fluid" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeftSection;
