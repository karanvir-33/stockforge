function NotFound() {
  return (
    <div className="container mt-12 px-3 py-4 md:p-5">
      <div className="row">
        <div className="col-12 text-center px-2 py-4 md:p-5">
          <h1 className="my-3 md:my-5 fs-2 md:fs-1 fg-primary">
            404 Not Found
          </h1>
          <p className="fg-secondary">
            Sorry, the page you are looking for does not exist.
          </p>
        </div>
      </div>
    </div>
  );
}

export default NotFound;
