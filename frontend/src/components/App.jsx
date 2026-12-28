import React, { useState, useEffect } from "react";
import "../styles.css";
import Project from "./Project";
import CreateProject from "./CreateProject";
import Navbar from "./Navbar";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./Login";
import { Hero, Hero2 } from "./hero";
import AboutMe from "./AboutMe";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5001";

export default function App() {
  const [projects, setProjects] = useState([]);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    fetch(`${API_URL}/api/projects`)
      .then((res) => res.json())
      .then((data) => setProjects(data))
      .catch((err) => console.error("Error fetching projects:", err));
      fetch(`${API_URL}/api/check-auth`, { credentials: "include" })
      .then((res) => {
        if (res.ok) {
          setIsAdmin(true);
        } else {
          setIsAdmin(false);
        }
      })
      .catch(() => setIsAdmin(false));
  }, []);
  console.log(projects);

  function handleLogout() {
    fetch(`${API_URL}/api/logout`, {
      method: "POST",
      credentials: "include",
    })
      .then((res) => {
        if (res.ok) {
          setIsAdmin(false);
        }
      })
      .catch((err) => console.error("Logout error:", err));
  }

  return (
    <BrowserRouter>
      <div className="App">
        <Navbar isAdmin={isAdmin} handleLogout={handleLogout} />

        <Routes>
          <Route
            path="/"
            element={
              <>
                <Hero />
                {isAdmin && <CreateProject />}
              </>
            }
          />

          <Route
            path="/projects"
            element={
              <>
                <Hero2 />

                {projects.map((project, index) => (
                  <Project
                    key={index}
                    name={project.title}
                    img={project.image_url}
                    description={project.description}
                    github={project.github_link}
                    loom={project.loom_link}
                  />
                ))}
              </>
            }
          />
          <Route
            path="/Login"
            element={<Login onLoginSuccess={() => setIsAdmin(true)} />}
          />
          <Route path="/about" element={<AboutMe />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
