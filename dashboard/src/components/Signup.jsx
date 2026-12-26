import { useState, useEffect } from "react";
import { signup, checksession } from "../api/auth";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";

function Signup() {
  const [info, setInfo] = useState({
    username: "",
    password: "",
    email: "",
    confPassword: "",
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    checksession().then((username) => {
      if (username) {
        navigate("/", { replace: true });
      }
    });
  }, []);

  useEffect(() => {
    if (!loading) return;

    let toastId;
    const timer = setTimeout(() => {
      toastId = toast.info("Backend is waking up, please wait a moment...");
    }, 3000);

    return () => {
      clearTimeout(timer);
      if (toastId) toast.dismiss(toastId);
    };
  }, [loading]);

  const handleInput = (e) => {
    const { name, value } = e.target;

    setInfo((prev) => {
      return {
        ...prev,
        [name]: value,
      };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    const { username, password, confPassword, email } = info;
    const isSignedUp = await signup(username, password, confPassword, email);

    setLoading(false);

    if (isSignedUp) {
      setInfo({
        username: "",
        password: "",
        email: "",
        confPassword: "",
      });
      setTimeout(() => {
        navigate("/", { replace: true });
      }, 1000);
    }
  };

  return (
    <div
      className="px-3 py-3 md:p-4 vh-100 overflow-hidden d-flex align-items-center justify-content-center"
      style={{ backgroundColor: "rgba(226, 229, 231, 0.3 )" }}
    >
      <div className="container d-flex justify-content-center align-items-center h-100">
        <div className="row justify-content-center align-items-center w-100 my-auto">
          <div className="col-12 lg:col-6 mx-auto my-auto d-flex flex-column justify-content-center align-items-center p-4 md:p-5 bg-white rounded-9">
            <div className="d-flex align-items-center">
              <Link to="/" className="mx-auto">
                <img
                  src="/media/favicon.svg"
                  alt="Logo"
                  className="w-5 h-5 mx-auto d-block"
                />
              </Link>

              <h1 className="fw-bold" style={{ color: "#38BDF8" }}>
                StockForge
              </h1>
            </div>

            <div className="row mx-auto w-100 sm:w-75 xl:w-50 mt-2 md:mt-3 justify-content-center">
              <form
                className="d-flex flex-column justify-content-center align-items-center w-100 needs-validation"
                onSubmit={(e) => handleSubmit(e)}
              >
                <h3 className="fw-semibold text-center">Sign up</h3>

                <p className="mt-3 text-center">
                  <i>Already have an account?</i>{" "}
                  <Link to="/login">
                    <i>Log in</i>
                  </Link>
                </p>

                <div className="d-flex flex-column gap-3 mt-3 w-100">
                  <input
                    type="text"
                    name="username"
                    className="form-control"
                    required
                    onChange={handleInput}
                    value={info.username}
                    placeholder="Username"
                  />

                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    onChange={handleInput}
                    value={info.email}
                    required
                    placeholder="Email"
                  />

                  <input
                    type="password"
                    name="password"
                    className="form-control"
                    required
                    onChange={handleInput}
                    value={info.password}
                    placeholder="Password"
                  />

                  <input
                    type="password"
                    name="confPassword"
                    className="form-control"
                    onChange={handleInput}
                    value={info.confPassword}
                    required
                    placeholder="Confirm Password"
                  />
                </div>

                <div className="mt-3 d-flex flex-column gap-3 w-100">
                  <button
                    type="submit"
                    className="btn bg-primary fg-white"
                    disabled={loading}
                  >
                    {loading ? "Signing up..." : "Sign up"}
                  </button>
                </div>
              </form>
            </div>

            <div className="row w-100">
              <div className="d-flex flex-column sm:flex-row justify-content-between align-items-center gap-2 mt-3 pt-2">
                <Link to="#">Help Centre</Link>
                <p className="m-0 text-center">
                  Download our mobile apps <Link to="#">iPhone</Link>{" "}
                  <Link to="#">Android</Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Signup;