import React from "react";

function LeftSection({
  imageURL,
  productName,
  productDesription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-6">
          <img src={imageURL} className="img-fluid" />
        </div>
        <div className="col-6 p-5">
          <h2 className="text-muted " style={{ marginLeft: "50px" }}>{productName}</h2>
          <p style={{ paddingLeft: "50px", paddingRight:"100px" }}>{productDesription}</p>
          <div>
            <a  style={{ paddingLeft: "55px" }} style={{ textDecoration: "none" }} className=" p-5" href={tryDemo}>Try Demo <i class="fa fa-long-arrow-right" aria-hidden="true"></i></a>
            <a  className=" p-5" href={learnMore} style={{ textDecoration: "none" }}>
              Learn More <i class="fa fa-long-arrow-right" aria-hidden="true"></i>
            </a>
          </div>  
          <div style={{ marginLeft: "47px" }} className="mt-4 ">
            <a href={googlePlay}>
              <img src="media/googlePlayBadge.svg" />
            </a>
            <a href={appStore}>
              <img
                src="media/appstoreBadge.svg"
                style={{ marginLeft: "50px" }}
              />
            </a>
          </div>
        </div>
      </div>  
    </div>
  );
}

export default LeftSection;