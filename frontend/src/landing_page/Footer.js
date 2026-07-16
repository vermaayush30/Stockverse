import React from "react";

function Footer() {
  return (
    <footer className="pb-1" style={{ backgroundColor: "rgb(250, 250, 250)" }}>
      <div className="container border-top mt-2 mb-0">
        <div className="row mt-5">
          <div className="col">
            <img src="media/logo.png" style={{ width: "50%" }} />
            <p>
              &copy; 2025-2026. All rights reserved.
            </p>
          </div>
          <div className="col ">
            <h6>Company</h6>
            <a href=""className="text-muted" style={{ textDecoration: "none" }}>About</a>
            <br />
            <a href=""className="text-muted" style={{ textDecoration: "none" }}>Products</a>
            <br />
            <a href=""className="text-muted" style={{ textDecoration: "none" }}>Pricing</a>
            <br />
            <a href=""className="text-muted" style={{ textDecoration: "none" }}>Careers</a>
            <br />
          </div>
          <div className="col">
            <h6>Support</h6>
            <a href=""className="text-muted" style={{ textDecoration: "none" }}>Contact</a>
            <br />
            <a href=""className="text-muted" style={{ textDecoration: "none" }}>Support portal</a>
            <br />
            <a href=""className="text-muted"style={{ textDecoration: "none" }}>List of charges</a>
            <br />
          </div>
          <div className="col">
            <h6>Account</h6>
            <a href=""className="text-muted" style={{ textDecoration: "none" }}>Open an account</a>
            <br />
            <a href=""className="text-muted" style={{ textDecoration: "none" }}>Fund transfer</a>
            <br />
            <a href=""className="text-muted"style={{ textDecoration: "none" }}>Track order</a>
            <br />
          </div>
        </div>
        <div className="mt-5 text-muted" style={{ fontSize: "14px" }}>
          <p>
            Stockverse is a demo stock-broking platform built for educational purposes as part of a personal portfolio project. It is not a registered broker and does not facilitate real trading, fund transfers, or investments. All data, pricing, and features shown are for demonstration only. 
          </p>

        </div>
      </div>
    </footer>
  );
}

export default Footer;