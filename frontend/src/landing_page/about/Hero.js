import React from "react";

function Hero() {
  return (
    <div className="container">
      <div className="row p-5 mt-5 mb-5">
        <h1 className="fs-4 text-center p-3 text-muted " style={{ lineHeight: "1.6", fontSize: "1.2em", fontWeight:"600"  }}  t>
          We reimagined how India invests in the stock market
          <br />
          Now, we are building the future of fintech, one platform at a time.
        </h1>
      </div>
      <div
        className="row p-5 mt-5 border-top text-muted"
        style={{ lineHeight: "1.8", fontSize: "1.2em" }}
      >
        <div className="col-6 p-5">
          <p>
            We kick-started our journey with a simple goal: to remove the
            friction that traders and investors face in India — high costs,
            poor support, and outdated technology. We named the company
            Stockverse, because we believe investing should feel like an
            entire universe of possibilities, not a single narrow app.
          </p>
          <p>
            Today, our transparent pricing and in-house technology have
            helped us become one of the fastest-growing platforms for retail
            investors in India.
          </p>
          <p>
            Thousands of clients place orders every day through our growing
            ecosystem of investment tools, built to make trading simple,
            fast, and honest.
          </p>
        </div>
        <div className="col-6 p-5">
          <p>
            In addition, we run a number of educational initiatives and
            community programs to help retail traders and investors make
            smarter, more informed decisions.
          </p>
          <p>
            <a href="" style={{ textDecoration: "none" }}>
              Stockverse Labs
            </a>
            , our fintech fund and incubator, invests in promising startups
            like AetherTrade, OrionInvest, and PesaFund — each built to solve
            a specific problem in the Indian capital markets.
          </p>
          <p>
            And yet, we are always building something new. Catch up on our
            latest product updates on our blog, or see what people are
            saying about the Stockverse ecosystem.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;