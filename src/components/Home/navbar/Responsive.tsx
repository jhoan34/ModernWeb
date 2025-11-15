"use client";
import MobileNav from "./movileNav";
import Nav from "./nav";
import { useState } from "react";

export default function ResponsiveNav() {
  const [showNav, setShowNav] = useState(false);
  const handleNavShow = () => setShowNav(true);
  const handleNavClose = () => setShowNav(false);

  return (
    <div>
      <Nav onOpen={handleNavShow} />
      <MobileNav showNav={showNav} onClose={handleNavClose} />
    </div>
  );
}
