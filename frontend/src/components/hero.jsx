import React from "react";

function Hero() {
  return (
    <section className="hero">
      <div class="container">
        <div class="row align-items-center g-5 pt-5">
          <div class="col-md-6">
            <img
              src="https://lh3.googleusercontent.com/a/ACg8ocKzIZMAaSJbIbgxsSPtYogljLyyGxQd3gvkjlik3d7quqG_PCI=s576-c-no"
              className="selfie"
              alt="Wasif's Selfie"
            />
          </div>
          <div class="col-md-6">
            <h1 class="display-5 fw-bold text-body-emphasis lh-1 mb-3">
              Hi I'm Wasif and I like to code.  Below are some of my
              projects😁
            </h1>
            <a href="https://github.com/wasif-amin" target="_blank">
              <button className="btn">My Github</button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
export default Hero;
