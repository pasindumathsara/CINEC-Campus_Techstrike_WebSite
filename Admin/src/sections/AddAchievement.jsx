import React, { useState } from 'react';
import { FaUpload } from 'react-icons/fa';

export default function AddAchievement({ goBack }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [subpilers, setSubpilers] = useState('');
  const [images, setImages] = useState([]);
  const [previews, setPreviews] = useState([]);

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setImages(files);
    setPreviews(files.map((file) => URL.createObjectURL(file)));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !description || images.length === 0 || !subpilers) {
      alert('Please fill all fields including subpilers and upload at least one image.');
      return;
    }

    const formData = new FormData();
    formData.append('title', title);
    formData.append('description', description);
    formData.append('subpilers', subpilers); // new field
    images.forEach((img) => formData.append('images', img));

    fetch('http://localhost:5000/api/achievements', {
      method: 'POST',
      body: formData,
    })
      .then((res) => {
        if (res.ok) {
          alert('Achievement added successfully!');
          setTitle('');
          setDescription('');
          setSubpilers('');
          setImages([]);
          setPreviews([]);
          goBack();
        } else {
          alert('Failed to add achievement.');
        }
      })
      .catch((err) => console.error(err));
  };

  return (
    <div className="max-w-3xl mx-auto mt-12 bg-gradient-to-tr from-white via-slate-100 to-white p-8 rounded-2xl shadow-2xl">
      <h2 className="text-3xl font-extrabold text-center text-blue-800 mb-8">
        🎖️ Add New Achievement
      </h2>

      <form onSubmit={handleSubmit} encType="multipart/form-data" className="space-y-6">
        {/* Title Input */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400"
            placeholder="Ex: Winner of Inter-University Coding Hackathon"
            required
          />
        </div>

        {/* Description Input */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows="5"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400"
            placeholder="Briefly describe the achievement"
            required
          />
        </div>

        {/* Subpilers Input */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Subpilers</label>
          <input
            type="text"
            value={subpilers}
            onChange={(e) => setSubpilers(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400"
            placeholder="Enter names separated by commas (e.g., Alice, Bob, Carol)"
            required
          />
        </div>

        {/* Upload Section */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Upload Achievement Photos</label>
          <div className="flex items-center space-x-4">
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleImageChange}
              className="block w-full text-sm text-gray-700 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-400 file:text-white hover:file:bg-blue-500"
              required
            />
            <FaUpload className="text-xl text-blue-400" />
          </div>

          {/* Image Previews */}
          {previews.length > 0 && (
            <div className="mt-4 grid grid-cols-2 md:grid-cols-3 gap-4">
              {previews.map((src, idx) => (
                <img
                  key={idx}
                  src={src}
                  alt={`Preview ${idx + 1}`}
                  className="h-40 w-full object-cover rounded-lg border shadow"
                />
              ))}
            </div>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-blue-400 text-white py-3 rounded-lg hover:bg-blue-500 font-bold text-lg transition duration-200"
        >
          ➕ Add Achievement
        </button>
      </form>
    </div>
  );
}
