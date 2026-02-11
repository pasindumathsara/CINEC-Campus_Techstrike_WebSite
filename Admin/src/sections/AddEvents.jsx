import React, { useState } from "react";

const AddEvents = () => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    subPillar: "",
    date: "",
    time: "",
    mode: "",
    location: "",
    registrationLink: "",
    capacity: "",
    contact: "",
    tags: "",
    banner: null, // file will be stored here
  });

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files && files.length > 0) {
      setFormData({ ...formData, [name]: files[0] }); // only set if file chosen
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  // Handle submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = new FormData();

      // Append only non-empty values
      for (let key in formData) {
        if (formData[key] !== "" && formData[key] !== null) {
          data.append(key, formData[key]);
        }
      }

      const res = await fetch("http://localhost:5000/api/events", {
        method: "POST",
        body: data,
      });

      const result = await res.json();

      if (result.success) {
        alert("✅ Event submitted successfully!");
        // Reset form
        setFormData({
          title: "",
          description: "",
          subPillar: "",
          date: "",
          time: "",
          mode: "",
          location: "",
          registrationLink: "",
          capacity: "",
          contact: "",
          tags: "",
          banner: null,
        });
      } else {
        alert("❌ Failed to submit event: " + result.message);
        console.error("Server response:", result);
      }
    } catch (error) {
      console.error("Error submitting event:", error);
      alert("Error submitting event");
    }
  };

  return (
    <div className="min-h-screen bg-[#0b132b] flex items-center justify-center p-6 text-gray-100">
      <div className="w-full max-w-4xl bg-[#1c2541] shadow-2xl rounded-2xl p-8 border border-[#3a506b] shadow-cyan-500/10">
        <h2 className="text-2xl font-bold text-cyan-400 mb-6 drop-shadow-md">➕ Add New Event</h2>

        <form
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          onSubmit={handleSubmit}
          encType="multipart/form-data"
        >
          {/* Event Title */}
          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-300">
              Event Title
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border-[#3a506b] bg-[#0b132b] text-white shadow-sm focus:border-cyan-400 focus:ring focus:ring-cyan-400/30"
              placeholder="Enter event title"
              required
            />
          </div>

          {/* Description */}
          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-300">
              Event Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              className="mt-1 w-full rounded-lg border-[#3a506b] bg-[#0b132b] text-white shadow-sm focus:border-cyan-400 focus:ring focus:ring-cyan-400/30"
              placeholder="Enter event details"
              required
            ></textarea>
          </div>

          {/* Sub-Pillar */}
          <div>
            <label className="block text-sm font-medium text-gray-300">
              Sub-Pillar
            </label>
            <select
              name="subPillar"
              value={formData.subPillar}
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border-[#3a506b] bg-[#0b132b] text-white shadow-sm focus:border-cyan-400 focus:ring focus:ring-cyan-400/30"
              required
            >
              <option value="">Select a sub-pillar</option>
              <option value="E-Sports">E-Sports</option>
              <option value="Professional Development">
                Professional Development
              </option>
              <option value="Graphic Design">Graphic Design</option>
              <option value="Entrepreneurship & Industrial Relations">
                Entrepreneurship & Industrial Relations
              </option>
            </select>
          </div>

          {/* Date */}
          <div>
            <label className="block text-sm font-medium text-gray-300">
              Event Date
            </label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border-[#3a506b] bg-[#0b132b] text-white shadow-sm focus:border-cyan-400 focus:ring focus:ring-cyan-400/30"
              required
            />
          </div>

          {/* Time */}
          <div>
            <label className="block text-sm font-medium text-gray-300">
              Event Time
            </label>
            <input
              type="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border-[#3a506b] bg-[#0b132b] text-white shadow-sm focus:border-cyan-400 focus:ring focus:ring-cyan-400/30"
              required
            />
          </div>

          {/* Mode */}
          <div>
            <label className="block text-sm font-medium text-gray-300">
              Mode
            </label>
            <select
              name="mode"
              value={formData.mode}
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border-[#3a506b] bg-[#0b132b] text-white shadow-sm focus:border-cyan-400 focus:ring focus:ring-cyan-400/30"
            >
              <option value="">Select mode</option>
              <option value="Online">Online</option>
              <option value="On-site">On-site</option>
              <option value="Hybrid">Hybrid</option>
            </select>
          </div>

          {/* Location */}
          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-300">
              Location / Venue
            </label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border-[#3a506b] bg-[#0b132b] text-white shadow-sm focus:border-cyan-400 focus:ring focus:ring-cyan-400/30"
              placeholder="Enter venue name or link"
            />
          </div>

          {/* Registration Link */}
          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-300">
              Registration Link
            </label>
            <input
              type="url"
              name="registrationLink"
              value={formData.registrationLink}
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border-[#3a506b] bg-[#0b132b] text-white shadow-sm focus:border-cyan-400 focus:ring focus:ring-cyan-400/30"
              placeholder="https://example.com"
            />
          </div>

          {/* Capacity */}
          <div>
            <label className="block text-sm font-medium text-gray-300">
              Capacity / Seats
            </label>
            <input
              type="number"
              name="capacity"
              value={formData.capacity}
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border-[#3a506b] bg-[#0b132b] text-white shadow-sm focus:border-cyan-400 focus:ring focus:ring-cyan-400/30"
              placeholder="e.g. 100"
            />
          </div>

          {/* Contact */}
          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-300">
              Contact Person
            </label>
            <input
              type="text"
              name="contact"
              value={formData.contact}
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border-[#3a506b] bg-[#0b132b] text-white shadow-sm focus:border-cyan-400 focus:ring focus:ring-cyan-400/30"
              placeholder="Name & Email / Phone"
            />
          </div>

          {/* Tags */}
          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-300">
              Tags / Keywords
            </label>
            <input
              type="text"
              name="tags"
              value={formData.tags}
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border-[#3a506b] bg-[#0b132b] text-white shadow-sm focus:border-cyan-400 focus:ring focus:ring-cyan-400/30"
              placeholder="e.g. leadership, esports, workshop"
            />
          </div>

          {/* Banner Upload */}
          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-300">
              Event Banner
            </label>
            <input
              type="file"
              name="banner"
              accept="image/*"
              onChange={handleChange}
              className="mt-1 block w-full text-gray-300 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-cyan-50 file:text-cyan-700 hover:file:bg-cyan-100"
            />
          </div>

          {/* Buttons */}
          <div className="col-span-2 flex justify-end space-x-4 mt-4">
            <button
              type="button"
              className="px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition"
            >
              Save as Draft
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-lg hover:from-cyan-500 hover:to-blue-500 transition shadow-lg shadow-cyan-500/30"
            >
              Publish Event
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddEvents;
