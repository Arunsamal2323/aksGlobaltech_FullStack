import React from 'react';

export default function ClientReviews() {
  return (
    <section className=" text-black py-20 px-6 md:px-16">
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-orange-500 mb-4">
          What Our Clients Say
        </h2>
        <p className="text-gray-700 max-w-2xl mx-auto">
          Hear directly from our clients about their experience with AKS GlobalTech.
        </p>
      </div>

      {/* Responsive iframe wrapper */}
      <div className="relative" style={{ paddingTop: '56.25%' /* 16:9 aspect ratio */ }}>
        <iframe
          src="https://widgets.sociablekit.com/google-reviews/iframe/25610829"
          title="Client Reviews"
          className="absolute top-0 left-0 w-full h-full border-0 rounded-lg shadow-lg"
          allowFullScreen
        ></iframe>
      </div>
    </section>
  );
}
