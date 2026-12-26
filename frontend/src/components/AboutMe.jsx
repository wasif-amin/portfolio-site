import React, { useState, useEffect } from "react";
import "../styles.css";

function AboutMe() {
  return (
    <div className="page-layout">
      <aside className="sidebar">
        <h2>About Me</h2>
        <p>Navigation or filters go here.</p>
      </aside>

      {/* You can leave the rest empty for now, or add an empty main container */}
      <main className="main-content"></main>
    </div>
  );
}
export default AboutMe;
