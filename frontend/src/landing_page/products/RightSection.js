import React from "react";

function RightSection({ imageURL, productName, productDesription, learnMore }) {
  return (
    <div className="container mt-5 " >
      <div className="row">
        <div className="col-6 " style={{ paddingTop: "40px", marginTop:"100px"}}>
          <h2 className="text-muted  mt-5" style={{ marginRight: "34px",paddingLeft: "100px"  }}>{productName}</h2>
          <p style={{ paddingLeft: "101px", paddingRight:"100px",marginTop:"15px" }}>{productDesription}</p>
          <div>
            <a style={{ paddingLeft: "100px", paddingRight:"100px",marginTop:"15px",textDecoration:"none" }}href={learnMore}>Learn More <i class="fa fa-long-arrow-right" aria-hidden="true"></i></a>
          </div>
        </div>
        <div className="col-6">
          <img src={imageURL} />
        </div>
      </div>
    </div>
  );
}

export default RightSection;