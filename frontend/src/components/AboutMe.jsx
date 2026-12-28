import React, { useState, useEffect } from "react";
import "../styles.css";

function AboutMe() {
  return (
    <div className="page-layout">
      <aside className="sidebar">
        <h2>About Me</h2>
      
        <h3>welcome!</h3>
        <p s>
          Hi, I'm Wasif! I'm from New Jersey and this is my little corner of the
          internet.
        </p>
        <br />
        <p>
          I enjoy writing code because it lets me exercise my creativity,
          problem solving, and critical thinking.So I build full stack web apps
          with robust backends and user friendly interactive frontends.
        </p>
        <p>
          {" "}
          I love watching Marvel movies and reading books on anthropology. And there's nothing I
          adore more than a good football sunday with family and friends! hit me
          up if you want to nerd out!
        </p>
        <a href="mailto:aminwasif96@gmail.com" className="btn">
          get in touch
        </a>
      </aside>

      <main className="main-content">
        <span className="center-w">w</span>
      </main>
    </div>
  );
}
export default AboutMe;
