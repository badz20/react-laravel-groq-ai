// src/Layout.js
import { Link } from "react-router-dom";
import { ROUTES } from "../../routes"; // adjust path if needed
import axios from "axios";
import { useState } from "react";
import Chatbot from "../Chatbot";

export default function Layout({ children }) {


  return (
    <div className="container-fluid">
      <div className="row">
        {/* Sidebar */}
        <nav
          className="col-md-3 col-lg-2 d-md-block sidebar collapse"
          id="sidebarMenu"
        >
          <div className="pt-3">
            <Link to={ROUTES.STUDENTS.INDEX}>Student Index</Link>
            <br />
            <Link to={ROUTES.STUDENTS.CREATE}>Create Student</Link>
            <br />
            <Link to={ROUTES.VOICE.INDEX}>AI Speech to Text</Link>
            <br />
            <Link to={ROUTES.FILES.INDEX}>AI File Summary</Link>
            <br />
            <Link to={ROUTES.AI.INDEX}>AI Image Generator</Link>
          </div>
        </nav>

        {/* Main */}
        <main className="col-md-9 ms-sm-auto col-lg-10 px-md-4">
          <button
            className="btn btn-primary mt-3 d-md-none"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#sidebarMenu"
          >
            Toggle Sidebar
          </button>

          {children}
      <Chatbot />

          {/* Chatbot Widget */}
         
        </main>
      </div>
    </div>
  );
}
