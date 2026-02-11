import Marquee from "react-fast-marquee";
import { FloatingActionIcons } from "../utils";
import {
  Search,
  Filter,
  Grid,
  List,
  Calendar,
  ChevronDown,
  EllipsisVertical,
  SquarePen,
  Trash2,
} from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ------------------- IMAGE URL HELPER -------------------
const getImageUrl = (imagePath) => {
  if (!imagePath) return null; // fallback if no image
  if (imagePath.startsWith("http")) return imagePath; // already full URL
  return `http://localhost:5000${imagePath}`; // prepend backend URL
};

// ------------------- FEATURED EVENT CARD -------------------
const FeaturedEventCard = ({ title, date, image = "", location }) => (
  <div className="flex items-center bg-[#1c2541] rounded-xl shadow-md overflow-hidden mx-2 min-w-[350px] max-w-md border border-[#3a506b] shadow-cyan-500/10">
    {image ? (
      <img
        src={getImageUrl(image)}
        alt={title}
        className="w-28 h-28 object-cover flex-shrink-0 border-r border-[#3a506b]"
      />
    ) : (
      <div className="w-28 h-28 bg-[#0b132b] flex items-center justify-center text-gray-500 border-r border-[#3a506b]">
        No Image
      </div>
    )}

    <div className="flex-1 p-4">
      <div className="grid grid-cols-2 gap-y-1 text-sm">
        <div className="font-medium text-cyan-400">Location :</div>
        <div className="text-gray-200">{location}</div>
        <div className="font-medium text-cyan-400">Event Name :</div>
        <div className="text-gray-200">{title}</div>
        <div className="font-medium text-cyan-400">Event Date :</div>
        <div className="text-gray-200">{date}</div>
      </div>
    </div>
  </div>
);

// ------------------- EVENT CARD -------------------
const EventCard = ({
  _id,
  title,
  description,
  date,
  time,
  location,
  image = "",
  viewMode = "grid",
  editMode = false,
  onDelete,
  onEdit
}) => {
  if (viewMode === "list") {
    return (
      <div className="flex items-center bg-[#1c2541] rounded-xl shadow-md overflow-hidden border border-[#3a506b] p-4 text-gray-200">
        {image ? (
          <img
            src={getImageUrl(image)}
            alt={title}
            className="w-20 h-20 object-cover rounded-lg flex-shrink-0 border border-[#3a506b]"
          />
        ) : (
          <div className="w-20 h-20 bg-[#0b132b] flex items-center justify-center text-gray-500 rounded-lg border border-[#3a506b]">
            No Image
          </div>
        )}

        <div className="flex-1 ml-4">
          <h3 className="text-lg font-semibold text-cyan-400 mb-1">{title}</h3>
          <p className="text-sm text-gray-300 mb-2">{description}</p>
          <div className="flex items-center gap-4 text-xs text-gray-400">
            <span className="font-medium text-cyan-300">{date}</span>
            <span>|</span>
            <span className="font-medium text-cyan-300">{time}</span>
            <span>|</span>
            <span className="font-medium text-indigo-300">{location}</span>
          </div>
        </div>
        {editMode && (
          <div className="ml-4 flex gap-2">
            <button
              className="p-2 rounded-full bg-[#0b132b] hover:bg-[#3a506b] transition-colors border border-[#3a506b]"
              title="Edit Event"
              onClick={() => onEdit({ _id, title, description, date, time, location, banner: image })}
            >
              <SquarePen className="text-cyan-400" size={20} />
            </button>
            <button
              className="p-2 rounded-full bg-[#0b132b] hover:bg-red-900/40 border border-red-900/50 transition-colors"
              title="Delete Event"
              onClick={() => onDelete(_id)}
            >
              <Trash2 className="text-red-500" size={20} />
            </button>
          </div>
        )}
      </div>
    );
  }

  // GRID VIEW
  return (
    <div className="rounded-xl shadow-xl overflow-hidden transition-transform duration-200 ease-out cursor-pointer max-w-80 bg-[#1c2541] hover:scale-105 hover:shadow-cyan-500/20 border border-[#3a506b relative group">
      {image ? (
        <img
          src={getImageUrl(image)}
          alt={title}
          className="w-full h-52 object-cover border-b border-[#3a506b]"
        />
      ) : (
        <div className="w-full h-52 bg-[#0b132b] flex items-center justify-center text-gray-500 border-b border-[#3a506b]">
          No Image
        </div>
      )}

      {editMode && (
        <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity bg-black/50 p-1 rounded-lg">
          <button
            className="p-1.5 rounded-full bg-[#0b132b] hover:bg-[#3a506b] transition text-cyan-400 border border-[#3a506b]"
            onClick={(e) => { e.stopPropagation(); onEdit({ _id, title, description, date, time, location, banner: image }); }}
          >
            <SquarePen size={16} />
          </button>
          <button
            className="p-1.5 rounded-full bg-[#0b132b] hover:bg-red-900/40 text-red-500 border border-red-900/50 transition"
            onClick={(e) => { e.stopPropagation(); onDelete(_id); }}
          >
            <Trash2 size={16} />
          </button>
        </div>
      )}

      <h3 className="mt-3 px-4 pt-3 mb-1 text-lg font-semibold text-cyan-400">
        {title}
      </h3>
      <p className="text-sm px-4 pb-6 text-gray-300 w-5/6">{description}</p>
      <div className="text-xs px-4 pb-3 text-gray-400 flex items-center gap-2">
        <span className="font-bold text-cyan-300">{date}</span>
        <span>|</span>
        <span className="font-bold text-cyan-300">{time}</span>
      </div>
      <div className="text-xs px-4 pb-3 text-gray-400 flex items-center gap-2">
        <span className="font-bold text-indigo-300">{location}</span>
      </div>
    </div>
  );
};

// ------------------- EVENTS COMPONENT -------------------
const Events = ({ isSidebarOpen, setSelectedSection }) => {
  const [activeTab, setActiveTab] = useState("active");
  const [viewMode, setViewMode] = useState("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOption, setSortOption] = useState("dateAsc");
  const [showIcons, setShowIcons] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [eventItems, setEventItems] = useState([]);
  const [editingEvent, setEditingEvent] = useState(null);
  const [editFormData, setEditFormData] = useState({
    title: "",
    description: "",
    subPillar: "",
    date: "",
    time: "",
    location: "",
    banner: null
  });

  const floatingActionIcons = FloatingActionIcons(
    setSelectedSection,
    setViewMode,
    setEditMode
  );

  // ------------------- FETCH EVENTS -------------------
  const fetchEvents = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/events");
      const data = await res.json();
      if (data.success) setEventItems(data.data);
    } catch (error) {
      console.error("Error fetching events:", error);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  // ------------------- HANDLE DELETE -------------------
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this event?")) return;
    try {
      const res = await fetch(`http://localhost:5000/api/events/${id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (data.success) {
        alert("Event deleted successfully");
        fetchEvents(); // Refresh list
      } else {
        alert("Failed to delete event: " + data.message);
      }
    } catch (error) {
      console.error("Error deleting event:", error);
      alert("Error deleting event");
    }
  };

  // ------------------- HANDLE EDIT -------------------
  const handleEdit = (event) => {
    setEditingEvent(event);
    setEditFormData({
      title: event.title,
      description: event.description || "",
      subPillar: event.subPillar || "",
      date: event.date || "",
      time: event.time || "",
      location: event.location || "",
      banner: null
    });
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = new FormData();
      for (let key in editFormData) {
        if (editFormData[key] !== null) {
          data.append(key, editFormData[key]);
        }
      }

      const res = await fetch(`http://localhost:5000/api/events/${editingEvent._id}`, {
        method: "PUT",
        body: data,
      });

      const result = await res.json();
      if (result.success) {
        alert("Event updated successfully");
        setEditingEvent(null);
        fetchEvents();
      } else {
        alert("Failed to update event: " + result.message);
      }
    } catch (error) {
      console.error("Error updating event:", error);
      alert("Error updating event");
    }
  };

  // ------------------- FILTER & SORT EVENTS -------------------
  const filteredEvents = eventItems
    .filter(
      (event) =>
        event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.description.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      if (sortOption === "dateAsc") return new Date(a.date) - new Date(b.date);
      if (sortOption === "dateDesc") return new Date(b.date) - new Date(a.date);
      if (sortOption === "nameAsc") return a.title.localeCompare(b.title);
      if (sortOption === "nameDesc") return b.title.localeCompare(a.title);
      return 0;
    });

  // ------------------- GROUP BY SUBPILLAR -------------------
  const subPillars = [
    "E-Sports",
    "Professional Development",
    "Graphic Design",
    "Entrepreneurship & Industrial Relations",
  ];

  const eventsBySubPillar = subPillars.map((pillar) => ({
    pillar,
    events: filteredEvents.filter((e) => e.subPillar === pillar),
  }));

  return (
    <div className="flex flex-col gap-6 relative min-h-screen overflow-hidden">
      {/* Featured Events */}
      <div className="hidden sm:block">
        <h1 className="text-2xl font-bold">Featured Events</h1>
        <Marquee
          pauseOnHover={true}
          speed={40}
          gradient={false}
          className={`mx-auto mt-8 sm:mt-10 grid gap-6 sm:gap-8 ${isSidebarOpen ? "max-w-6xl" : "max-w-7xl"
            }`}
        >
          {eventItems.slice(0, 5).map((event, index) => (
            <FeaturedEventCard
              key={index}
              {...event}
              image={event.banner} // <-- FIXED: pass banner as image
            />
          ))}
        </Marquee>
      </div>

      {/* Explore Events */}
      <div className="mt-12">
        <h1 className="text-2xl font-bold mb-6 text-cyan-400 drop-shadow-md">Explore All Events</h1>

        {/* Search & Sort Bar */}
        <div className="max-w-7xl mx-auto bg-[#1c2541] rounded-xl p-4 mb-6 shadow-lg border border-[#3a506b] flex flex-wrap items-center gap-4 justify-between">
          <div className="flex flex-1 min-w-[300px] relative">
            <input
              type="text"
              placeholder="Search by title, location, description"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-4 pr-12 py-2 rounded-lg border border-[#3a506b] bg-[#0b132b] text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent placeholder-gray-400"
            />
            <Search
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-cyan-400"
              size={20}
            />
          </div>

          <div className="flex items-center gap-2">
            <span className="text-gray-300 font-medium">Sort By:</span>
            <select
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
              className="px-3 py-2 border border-[#3a506b] rounded-lg bg-[#0b132b] text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
            >
              <option value="dateAsc">Date: Earliest</option>
              <option value="dateDesc">Date: Latest</option>
              <option value="nameAsc">Name: A-Z</option>
              <option value="nameDesc">Name: Z-A</option>
            </select>
          </div>
        </div>

        {/* Events by SubPillar */}
        {eventsBySubPillar.map(({ pillar, events }) => (
          <div key={pillar} className="mb-12">
            <h2 className="text-xl font-bold mb-4 border-b-2 border-cyan-500 text-cyan-300 inline-block pb-1">
              {pillar}
            </h2>
            {events.length === 0 ? (
              <p className="text-gray-500 mb-4 italic">No events in this category</p>
            ) : (
              <div
                className={`grid gap-6 sm:gap-8 ${viewMode === "grid"
                  ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 justify-items-center"
                  : "grid-cols-1"
                  } ${isSidebarOpen ? "max-w-6xl" : "max-w-7xl"}`}
              >
                {events.map((event, index) => (
                  <EventCard
                    key={index}
                    {...event}
                    image={event.banner}
                    viewMode={viewMode}
                    editMode={editMode}
                    onDelete={handleDelete}
                    onEdit={handleEdit}
                  />
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Floating Action Icons */}
      <div
        className="absolute bottom-0 right-0 p-3 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full shadow-lg hover:from-blue-500 hover:to-cyan-500 transition-colors cursor-pointer shadow-cyan-500/30"
        onClick={() => setShowIcons((prev) => !prev)}
      >
        <EllipsisVertical size={20} />
        <AnimatePresence>
          {showIcons && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
              className="absolute bottom-0 right-0"
            >
              {floatingActionIcons.map((action, index) => {
                const IconComponent = action.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20, scale: 0.8 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 20, scale: 0.8 }}
                    transition={{
                      delay: action.delay,
                      type: "spring",
                      stiffness: 400,
                      damping: 30,
                    }}
                    className={`absolute ${action.bottom} right-0 p-3 bg-blue-600 rounded-full shadow-lg hover:bg-blue-700 transition-colors cursor-pointer`}
                    onClick={action.onClick}
                  >
                    <IconComponent size={20} />
                  </motion.div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Edit Modal */}
      <AnimatePresence>
        {editingEvent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-[#1c2541] w-full max-w-2xl rounded-2xl overflow-hidden border border-[#3a506b] shadow-2xl"
            >
              <div className="p-6 border-b border-[#3a506b] flex justify-between items-center bg-[#0b132b]">
                <h2 className="text-xl font-bold text-cyan-400">Edit Event</h2>
                <button
                  onClick={() => setEditingEvent(null)}
                  className="text-gray-400 hover:text-white transition"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleEditSubmit} className="p-6 space-y-4 max-h-[70vh] overflow-y-auto custom-scrollbar">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-gray-400 mb-1">Title</label>
                    <input
                      type="text"
                      value={editFormData.title}
                      onChange={(e) => setEditFormData({ ...editFormData, title: e.target.value })}
                      className="w-full px-4 py-2 rounded-lg bg-[#0b132b] border border-[#3a506b] text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
                      required
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-gray-400 mb-1">Description</label>
                    <textarea
                      value={editFormData.description}
                      onChange={(e) => setEditFormData({ ...editFormData, description: e.target.value })}
                      className="w-full px-4 py-2 rounded-lg bg-[#0b132b] border border-[#3a506b] text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 h-24"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1">Date</label>
                    <input
                      type="date"
                      value={editFormData.date}
                      onChange={(e) => setEditFormData({ ...editFormData, date: e.target.value })}
                      className="w-full px-4 py-2 rounded-lg bg-[#0b132b] border border-[#3a506b] text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1">Time</label>
                    <input
                      type="time"
                      value={editFormData.time}
                      onChange={(e) => setEditFormData({ ...editFormData, time: e.target.value })}
                      className="w-full px-4 py-2 rounded-lg bg-[#0b132b] border border-[#3a506b] text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
                      required
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-gray-400 mb-1">Location</label>
                    <input
                      type="text"
                      value={editFormData.location}
                      onChange={(e) => setEditFormData({ ...editFormData, location: e.target.value })}
                      className="w-full px-4 py-2 rounded-lg bg-[#0b132b] border border-[#3a506b] text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1">Sub-Pillar</label>
                    <select
                      value={editFormData.subPillar}
                      onChange={(e) => setEditFormData({ ...editFormData, subPillar: e.target.value })}
                      className="w-full px-4 py-2 rounded-lg bg-[#0b132b] border border-[#3a506b] text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
                      required
                    >
                      <option value="E-Sports">E-Sports</option>
                      <option value="Professional Development">Professional Development</option>
                      <option value="Graphic Design">Graphic Design</option>
                      <option value="Entrepreneurship & Industrial Relations">Entrepreneurship & Industrial Relations</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1">New Banner (Optional)</label>
                    <input
                      type="file"
                      onChange={(e) => setEditFormData({ ...editFormData, banner: e.target.files[0] })}
                      className="w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-cyan-500/20 file:text-cyan-400 hover:file:bg-cyan-500/30"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-3 mt-6">
                  <button
                    type="button"
                    onClick={() => setEditingEvent(null)}
                    className="px-6 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 text-white transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 rounded-lg bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold shadow-lg shadow-cyan-500/20 transition"
                  >
                    Update Event
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Events;
