'use client';
import React from 'react';

const HomePage = () => {
  return (
    <main className="min-h-screen bg-white text-gray-900 px-6 py-12">
      {/* Hero Section */}
      <section className="max-w-5xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-pink-600 mb-4">
          Welcome to FoodPanda 🍔
        </h1>
        <p className="text-lg md:text-xl mb-6">
          Your favorite meals delivered hot and fresh — anytime, anywhere.
        </p>
        <p className="text-base md:text-lg text-gray-700">
          FoodPanda is Pakistan’s leading food delivery service, connecting you with local restaurants, cafes, and shops. With just a few clicks, enjoy delicious meals, snacks, groceries, and more — delivered right to your door.
        </p>
      </section>

      {/* Featured Services */}
      <section className="mt-16 max-w-6xl mx-auto">
        <h2 className="text-3xl font-semibold text-center text-pink-500 mb-8">
          What We Offer
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-gray-100 rounded-xl p-6 shadow hover:shadow-md transition duration-300">
            <h3 className="text-xl font-bold mb-2">Food Delivery</h3>
            <p className="text-gray-700 text-sm">
              Order from hundreds of local restaurants and get food delivered fast.
            </p>
          </div>

          <div className="bg-gray-100 rounded-xl p-6 shadow hover:shadow-md transition duration-300">
            <h3 className="text-xl font-bold mb-2">Grocery Delivery</h3>
            <p className="text-gray-700 text-sm">
              From snacks to essentials — get groceries from top stores at your doorstep.
            </p>
          </div>

          <div className="bg-gray-100 rounded-xl p-6 shadow hover:shadow-md transition duration-300">
            <h3 className="text-xl font-bold mb-2">PandaMart</h3>
            <p className="text-gray-700 text-sm">
              Our own quick-commerce store — delivering essentials in under 30 minutes.
            </p>
          </div>
        </div>
      </section>

      {/* About Company */}
      <section className="mt-20 max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-semibold mb-4 text-pink-600">
          About FoodPanda
        </h2>
        <p className="text-gray-700 text-base md:text-lg">
          Launched in Pakistan in 2013, FoodPanda has transformed how people enjoy their favorite food. With thousands of partner restaurants and a fleet of dedicated riders, we make mealtime easy, quick, and enjoyable. Our mission is to bring convenience to your life — one delivery at a time.
        </p>
      </section>
    </main>
  );
};

export default HomePage;
