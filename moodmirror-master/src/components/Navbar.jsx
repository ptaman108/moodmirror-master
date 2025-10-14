import React, { useState } from "react";

const NavItem = ({ children, active, onClick }) => (
  <li
    className={`cursor-pointer px-4 py-2 rounded-md transition-all duration-300 ${
      active ? "bg-secondary text-white" : "text-white hover:bg-primary-dark hover:translate-y-[-2px]"
    }`}
    onClick={onClick}
  >
    {children}
  </li>
);

export default function Navbar({ active, setActive }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="top-0 left-0 w-full bg-primary shadow-md z-10">
      <div className="container mx-auto px-6 py-3 flex justify-between items-center">
        <div className="text-2xl font-bold text-white transition-all duration-300 hover:scale-105">MoodMirror</div>
        <div className="hidden md:flex">
          <ul className="flex space-x-4">
            <NavItem active={active === "home"} onClick={() => setActive("home")}>
              Home
            </NavItem>
            <NavItem
              active={active === "dashboard"}
              onClick={() => setActive("dashboard")}
            >
              Dashboard
            </NavItem>
            <NavItem active={active === "about"} onClick={() => setActive("about")}>
              About
            </NavItem>
          </ul>
        </div>
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-white">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path>
            </svg>
          </button>
        </div>
      </div>
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-20 flex flex-col items-center justify-center md:hidden">
          <button onClick={() => setIsOpen(false)} className="absolute top-4 right-4 text-white">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
          <ul className="flex flex-col space-y-4 text-center">
            <NavItem active={active === "home"} onClick={() => { setActive("home"); setIsOpen(false); }}>
              Home
            </NavItem>
            <NavItem
              active={active === "dashboard"}
              onClick={() => { setActive("dashboard"); setIsOpen(false); }}
            >
              Dashboard
            </NavItem>
            <NavItem active={active === "about"} onClick={() => { setActive("about"); setIsOpen(false); }}>
              About
            </NavItem>
          </ul>
        </div>
      )}
    </nav>
  );
}