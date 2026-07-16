import React from "react";
import { Link } from "react-router-dom";

function Universe() {
  return (
    <div className="container mt-5">
      <div className="row text-center">
        <h1 className="mt-5">The Stockverse Universe</h1>
        <p>
          Extend your trading and investment experience even further with our
          partner platforms
        </p>

        <div className="col-4 p-3 mt-5">
          <img src="media/invest2.png" alt="Invest" />
        </div>
        <div className="col-4 p-3 mt-5">
          <img src="media/Mutualfunds.png" alt="Mutual Funds" />
        </div>
        <div className="col-4 p-3 mt-5">
          <img src="media/Optiontrading.png" alt="Option Trading" />
        </div>
        <div className="col-4 p-3 mt-5">
          <img src="media/track.png" alt="Track" />
        </div>
        <div className="col-4 p-3 mt-5">
          <img src="media/case.png" alt="Case" />
        </div>
        <div className="col-4 p-3 mt-5">
          <img src="media/Paisa.png" alt="Paisa" />
        </div>
        <Link
          to="/signup"
          className="p-2 btn btn-primary fs-5 mt-3 mb-5"
          style={{ width: "20%", margin: "0 auto" }}
        >
          Signup Now
        </Link>
      </div>
    </div>
  );
}

export default Universe;