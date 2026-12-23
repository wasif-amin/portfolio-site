import React from "react";

function Hero() {
  return (
    <section className="hero">
      <div class="container">
        <div class="row align-items-center g-5 pt-5">
          <div class="col-md-6">
            <img
              src="https://cdn.phototourl.com/anon/2026-12-09-b03286ad-926e-45ad-b04a-e5e8560251d4.jpg
"
              className="selfie"
              alt="Wasif's Selfie"
            />
          </div>
          <div class="col-md-6">
            <h1 class="display-5 fw-bold text-body-emphasis lh-1 mb-3">
              Hi I'm Wasif. open the menu to learn about me :)
            </h1>
          </div>
        </div>
      </div>
    </section>
  );
}
function Hero2() {
  return (
    <section className="hero">
      <div class="container">
        <div class="row align-items-center g-5 pt-5">
          <div class="col-md-6">
            <img
              src="https://images.presentationgo.com/2025/04/software-developer-coding-laptop.jpg
"
              className="selfie"
              alt="Wasif's Selfie"
            />
          </div>
          <div class="col-md-6">
            <h1 class="display-5 fw-bold text-body-emphasis lh-1 mb-3">
              Check out some of my personal projects below 
            </h1>
          </div>
        </div>
      </div>
    </section>
  );
}
export { Hero, Hero2 };
