import React from "react";

function Team() {
  return (
    <div className="container">
      <div className="row p-3 mt-5 border-top">
        <h1 className="text-center">People</h1>
      </div>
      <div
        className="row p-3 text-muted align-items-center"
        style={{ lineHeight: "1.8", fontSize: "1.2em" }}
      >
        <div className="col-6 p-3 text-center">
          <img
            src="media/me.jpg"
            style={{
              width: "250px",
              height: "250px",
              borderRadius: "100%",
              objectPosition: "center 15%",
              objectFit: "cover",
              display: "block",
              margin: "0 auto",
            }}
          />
          <h3 className="mt-5">Ayush Verma</h3>
          <h6>Team Stockverse</h6>
        </div>
        <div className="col-6 p-3">
          <p>
            Ayush is an IIIT graduate who has always been drawn to the world
            of stock market. He started out as a trader himself,
            experiencing firsthand the gaps and frustrations retail
            investors face in India — and founded Stockverse to fix exactly
            that.
          </p>
          <p>
            He believes technology and trading go hand in hand, and is
            focused on building a platform that makes investing simpler,
            faster, and more transparent for everyone.
          </p>
          <p>Playing badminton, handball, and TT is his zen.</p>
          <p>
            Connect on <a href="">Homepage</a> / <a href="">LinkedIn</a> /{" "}
            <a href="">Twitter</a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Team;