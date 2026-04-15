import React from "react";
import { useNavigate } from "react-router-dom";

const PlantCard = ({ title, image, plant }) => {

  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/upload/${plant}`)}
      className="cursor-pointer bg-white shadow-md rounded-2xl overflow-hidden hover:shadow-xl transition"
    >
      <img src={image} className="h-48 w-full object-cover" />

      <div className="p-4 text-center">
        <h2 className="text-xl font-semibold">{title}</h2>
        <p className="text-gray-500 text-sm mt-1">
          Click to detect disease
        </p>
      </div>
    </div>
  );
};

export default PlantCard;