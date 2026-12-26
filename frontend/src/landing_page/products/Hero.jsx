function Hero() {
  return (
    <div className="container mt-12 px-3 py-4 md:p-5">
      <div className="row text-center">
        <div className="col-12">
          <h1 className="fs-2 md:fs-1">Technology</h1>
          <h3 className="fg-secondary mt-3 fs-5 md:fs-lg">
            Sleek, modern and intuitive trading platforms
          </h3>
          <p className="mt-3">
            Check out{" "}
            <a href="" className="text-decoration-none">
              our investment offerings{" "}
              <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
