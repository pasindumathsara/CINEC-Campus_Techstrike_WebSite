import React, { useState } from "react";
import SideBar from "../components/SideBar";
import NavBar from "../components/NavBar";
import Content from "../components/Content";

const Home = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [selectedSection, setSelectedSection] = useState("dashboard");

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">
      <SideBar
        isSidebarOpen={isSidebarOpen}
        toggleSidebar={toggleSidebar}
        selectedSection={selectedSection}
        setSelectedSection={setSelectedSection}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <NavBar isSidebarOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
        <div className="flex-1 overflow-y-auto">
          <Content selectedSection={selectedSection} isSidebarOpen={isSidebarOpen} setSelectedSection={setSelectedSection} />
        </div>
      </div>
    </div>
  );
};

export default Home;
