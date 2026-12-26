import { Link } from "react-router-dom";

function RightSection({ imageUrl, productName, productDescription }) {
  return (
    <div className="container mt-12 border-top px-3 py-4 md:p-5">
      <div className="row mt-5">
        <div className="col-12 lg:col-6 mb-4 lg:mb-0">
          <h1>{productName}</h1>
          <p className="mt-5">{productDescription}</p>
          <Link to="#" className="text-decoration-none">
            Learn More{" "}
            <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
          </Link>
        </div>

        <div className="col-12 lg:col-6 p-3 md:p-4 lg:p-5 text-center">
          <img src={imageUrl} alt={productName} className="w-75 img-fluid" />
        </div>
      </div>
    </div>
  );
}

export default RightSection;
