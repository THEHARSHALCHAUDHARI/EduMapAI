const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      rating: 5,
      text: "The AI-powered planner helped me optimize my study time. I went from struggling with physics to scoring 92% on my finals. The personalized recommendations were exactly what I needed!",
      name: "Priya M.",
      role: "Class 12 Science Student",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=120&q=80"
    },
    {
      id: 2,
      rating: 4.5,
      text: "The way content is organized makes learning so much easier. I can quickly find what I need, and the practice MCQs help reinforce concepts. The Smart Content Feed feature is a game-changer.",
      name: "Rahul K.",
      role: "Engineering Student",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=120&q=80"
    },
    {
      id: 3,
      rating: 5,
      text: "As a parent, I appreciate how EduMap AI identifies my daughter's learning gaps. The progress tracking gives me peace of mind, and I can see her improvement in real-time. Worth every penny!",
      name: "Sunita R.",
      role: "Parent",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=120&q=80"
    }
  ];

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    // Full stars
    for (let i = 0; i < fullStars; i++) {
      stars.push(<i key={`full-${i}`} className="ri-star-fill"></i>);
    }

    // Half star if needed
    if (hasHalfStar) {
      stars.push(<i key="half" className="ri-star-half-fill"></i>);
    }

    // Empty stars
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<i key={`empty-${i}`} className="ri-star-line"></i>);
    }

    return stars;
  };

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl font-bold font-poppins text-neutral-900">What Our Students Say</h2>
          <p className="mt-4 text-lg text-neutral-700">
            Join thousands of students who have transformed their learning experience with EduMap AI
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-white rounded-xl shadow-card p-6 border border-neutral-200">
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400">
                  {renderStars(testimonial.rating)}
                </div>
                <span className="ml-2 text-sm text-neutral-600">{testimonial.rating.toFixed(1)}</span>
              </div>
              <p className="text-neutral-700 mb-6">
                "{testimonial.text}"
              </p>
              <div className="flex items-center">
                <img 
                  src={testimonial.avatar} 
                  alt={testimonial.name} 
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div className="ml-3">
                  <h4 className="text-sm font-semibold text-neutral-900">{testimonial.name}</h4>
                  <p className="text-xs text-neutral-600">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
