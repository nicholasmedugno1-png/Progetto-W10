import { Link } from "react-router";
import { FaExclamationTriangle } from "react-icons/fa";

function MyErrorSearch({ cityName }) {
  return (
    <div
      className="d-flex justify-content-center align-items-center py-5"
      style={{ minHeight: "65vh" }}
    >
      <div className="msgErrorUrl bg-dark text-white text-center p-4 p-md-5 rounded-4 shadow-lg border border-danger border-opacity-50">
        <div className="mb-3 text-danger">
          <FaExclamationTriangle size={56} />
        </div>
        <h2 className="fw-bold mb-2">Città non trovata</h2>
        <p className="text-light opacity-75 mb-4">
          {cityName ? (
            <>
              Non esistono città con il nome{" "}
              <strong className="text-white">"{cityName}"</strong>.
            </>
          ) : (
            "Non esistono città con il nome scelto."
          )}
        </p>
        <Link to="/" className="btn btn-danger px-4 py-2 fw-semibold">
          Torna alla Home
        </Link>
      </div>
    </div>
  );
}

export default MyErrorSearch;