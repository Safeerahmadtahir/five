"use client";
import React from "react";

const Home: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 text-center p-6">
      <h1 className="text-4xl font-bold mb-9">Home Page</h1>
      <p className="text-red-400 mb-6">
        Lahore, the cultural capital of Pakistan, is a vibrant city known for its rich history, stunning architecture, and lively atmosphere. Famous landmarks such as the Lahore Fort, Badshahi Mosque, Shalimar Gardens, and Minar-e-Pakistan reflect its Mughal heritage. The city is also renowned for its bustling bazaars, delicious traditional food, and thriving arts and literary scene. Lahore beautifully blends history with modernity, making it a hub of culture, education, and commerce in Pakistan.

      </p>
      <img
        src="/l.jpg"
        alt="Hero"
        className="w-80 h-60 object-cover rounded shadow"
      />
    </div>
  );
};

export default Home;
