import React, { useState, useEffect } from "react";
import "../styles.css";

function AboutMe() {
  return (
    <div className="page-layout">
      <aside className="sidebar">
        <h2>About Me</h2>
        <h3 >welcome</h3>
        <p s>
          Hi I'm Wasif! I'm from New Jersey and this is my little corner of the
          internet.
        </p>
        <p>
          I enjoy writing code because it lets me exercise my creativity,
          problem solving, and critical thinking.I do this by building full
          stack web apps robust backends with user friendly interactive
          frontends.
        </p>
        <p>
          {" "}
          I love watching Marvel movies and reading books. And I think theres
          nothing like a good football sunday! hit me up if you want to nerd out{" "}
        </p>
      </aside>

      <main className="main-content">
        <span className="center-w">w</span>
      </main>
    </div>
  );
}
export default AboutMe;
