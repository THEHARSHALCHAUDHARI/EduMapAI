const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      rating: 5,
      text: "I was mid-Fortnite with my son when Grandma Ornella burst in about dinner, but I couldn’t focus—EduMap had just dropped a new AI-recommended Chemistry path. The reaction mechanisms? So spicy, I cloned myself five times just to absorb them faster. By dessert, I was balancing redox equations in my head while dodging pureed cabbage. This app’s not a tool—it’s a transformation arc!",
      name: "Tralalero Tralala",
      role: "Shark in Sneakers",
      avatar: "https://m.media-amazon.com/images/I/61B27xd-3oL._AC_SL1500_.jpg"
    },
    {
      id: 2,
      rating: 4.5,
      text: "Too good. Especially the Mechanics module—pure divine warfare. I understood torque so well I nearly rotated out of existence. Even my sister, Bombombini Gusini, who once thought Newton was a pasta brand, became a physics menace. Together, we finally defeated our ancient enemy, Lirilì Larilà, in a 1v1 on the slopes of Vector Hill. EduMap didn’t just teach us—it forged us.",
      name: "Bombardiro Crocodilo",
      role: "B-25 Mitchell with a crocodile head & creation of Demiurge",
      avatar: "https://static.wikia.nocookie.net/brainrotnew/images/1/10/Bombardiro_Crocodilo.jpg"
    },
    {
      id: 3,
      rating: 5,
      text: "At first I was just a mossy forest being with a haunted hat, but these AI-powered concept explainers changed my life. The Biology section? So clean, even Slim the frog stopped croaking during mitosis lectures. I went from sobbing in leaf piles to diagramming cell cycles in my sleep. Now I sprint through the forest yelling 'chloroplast supremacy' and honestly, I feel powerful. Worth every penny!",
      name: "Brr Brr Patapim",
      role: "reincarnation of the great Sith Lord Darth Plagueis & immortal Patapim",
      avatar: "https://static.wikia.nocookie.net/brainrotnew/images/f/f7/Brr_Brr_Patapim.png"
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
            Join thousands of students who transformed their learning experience with EduMap AI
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
