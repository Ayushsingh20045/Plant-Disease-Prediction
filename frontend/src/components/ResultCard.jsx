import React from "react";

const ResultCard = ({ image, disease, confidence }) => {

  return (

    <div className="bg-white shadow-lg rounded-2xl p-6 mt-8">

      <h2 className="text-2xl font-semibold text-center mb-6">
        Prediction Result
      </h2>

      <div className="grid md:grid-cols-2 gap-6 items-center">

        {/* uploaded image */}
        <div>

          <img
            src={image}
            alt="uploaded plant"
            className="rounded-xl shadow-md w-full h-64 object-cover"
          />

        </div>

        {/* result info */}
        <div className="space-y-4">

          <div className="bg-green-50 p-4 rounded-xl">

            <p className="text-gray-500">Disease Name</p>

            <h3 className="text-xl font-bold text-green-700">
              {disease}
            </h3>

          </div>

          <div className="bg-emerald-50 p-4 rounded-xl">

            <p className="text-gray-500">Confidence</p>

            <h3 className="text-xl font-bold text-emerald-700">
              {confidence}
            </h3>

          </div>

          <div className="bg-gray-50 p-4 rounded-xl">

            <p className="text-gray-500">
              AI analysis suggests this plant may have the above disease.
              Please consult agricultural expert for confirmation.
            </p>

          </div>

        </div>

      </div>

    </div>

  );

};

export default ResultCard;