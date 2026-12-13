
import { Link } from "react-router";
import { FaExclamationTriangle } from "react-icons/fa";

function MsgErrorUrl () {
    return (

        <div className="d-flex justify-content-center align-items-center py-5">
                  <div
                    className="msgErrorUrl text-center text-white p-4 p-md-5 rounded-4 shadow-lg border border-danger border-opacity-50"
                    
                  >
                    <div className="mb-3 text-danger">
                      <FaExclamationTriangle size={56} />
                    </div>
                    <h2 className="fw-bold mb-2">URL strano!</h2>
                    <p className="text-secondary mb-4">
                      Questo indirizzo non porta a nessuna pagina valida. Controlla l/'URL
                      oppure torna alla Home.
                    </p>
                    <Link to="/" className="btn btn-danger px-4 py-2 fw-semibold">
                      Torna alla Home
                    </Link>
                  </div>
                </div>
    )
}

export default MsgErrorUrl