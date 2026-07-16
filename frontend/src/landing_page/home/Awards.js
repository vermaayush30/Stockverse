import React from "react";

function Awards() {
  return (
    <div className="container ">
      <div className="row">
        <div className="col-6 p-5">
          <img src="media/Awards.png" className="img-fluid" alt="Startup of the year 2026" />
        </div>
        <div className="col-6 p-5 mt-2">
          <h1>Your Next stock Broker</h1>
          <p className="mb-3">
            Several Stockverse clients grow their money and assests daily by trading and investing in:
          </p>
          <div className="row">
            <div className="col-6">
              <ul>
                <li>
                  <p>Futures and Options</p>
                </li>
                <li>
                  <p>Commodity derivatives</p>
                </li>
              </ul>

            </div>
            <div className="col-6">
              <ul>
                <li>
                  <p>Stocks & IPOs</p>
                </li>
                <li>
                  <p>Direct mutual funds</p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Awards;