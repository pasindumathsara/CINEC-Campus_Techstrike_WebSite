import Dashboard from "../sections/Dashboard";
import Users from "../sections/Users";
import Settings from "../sections/Settings";
import Events from "../sections/Events";
import AddEvents from "../sections/AddEvents";
import Sub_Pillars from "../sections/Sub_Pillars";
import Board_Members from "../sections/Board_Members";
import Applications from "../sections/Applications";
import Messages from "../sections/Messages";
import AddAchievement from "../sections/AddAchievement";
import AddAnnouncement from "../sections/AddAnnouncement";



const Content = ({ selectedSection, isSidebarOpen, setSelectedSection }) => {
  return (
    <div>
      {selectedSection === "dashboard" && <Dashboard />}
      {selectedSection === "users" && <Users />}
      {selectedSection === "events" && <Events isSidebarOpen={isSidebarOpen} setSelectedSection={setSelectedSection} />}
      {selectedSection === "add-events" && <AddEvents />}
      {selectedSection === "settings" && <Settings />}
      {selectedSection === "Sub_Pillars" && <Sub_Pillars />}
      {selectedSection === "Board_Members" && <Board_Members />}
      {selectedSection === "applications" && <Applications />}
      {selectedSection === "announcement" && <AddAnnouncement />}
      {selectedSection === "messages" && <Messages />}
      {selectedSection === "add-achievement" && <AddAchievement goBack={() => setSelectedSection("dashboard")} />}
      {!["dashboard", "users", "events", "add-events", "settings", "Sub_Pillars", "Board_Members", "applications", "announcement", "messages", "add-achievement"].includes(selectedSection) && (
        <div className="p-5">Select a section</div>
      )}
    </div>
  );
};

export default Content;
