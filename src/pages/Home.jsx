import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { HiArrowRight } from 'react-icons/hi';
import { Swiper, SwiperSlide } from 'swiper/react';
// I removed 'Navigation' since you wanted the arrows hidden
import { Pagination, Autoplay, EffectFade } from 'swiper/modules';

// Import Swiper CSS
import 'swiper/css';
// import 'swiper/css/navigation'; // This is commented out, as requested
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

// --- Sample Data for the Slider (Using YOUR new images) ---
const heroSlides = [
  {
    id: 1,
    title: "Discover NAK Store",
    subtitle: "Find everything you need, all in one place.",
    image: "https://images.samsung.com/latin_en/smartphones/galaxy-s25-ultra/images/galaxy-s25-ultra-features-kv.jpg?imbypass=true",
  },
  {
    id: 2,
    title: "New Season Arrivals",
    subtitle: "Check out the latest trends and collections.",
    image: "https://www.maxis.com.my/content/dam/mxs/images/rebrand/devices/apple-iphone-17/pre-order/iphone-17-pro-series-preorder-herobanner-mobile.webp",
  },
  {
    id: 3,
    title: "Exclusive Online Deals",
    subtitle: "Amazing products at prices you'll love.",
    image: "https://i.gadgets360cdn.com/large/vivo_ultra_x100_1735801376864.jpg",
  },
];

const Home = () => {
  const { products } = useApp();
  // We'll show 12 products for the professional grid
  const featuredProducts = products.slice(0, 12); 

  return (
    <div className="min-h-screen font-inter">
<section className="relative w-full h-[60vh] md:h-[450px] text-white">
        <Swiper
          modules={[Pagination, Autoplay, EffectFade]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          loop={true}
          className="w-full h-full"
        >
          {heroSlides.map((slide) => (
            <SwiperSlide key={slide.id}>
              <div className="relative w-full h-full">
                {/* Background Image */}
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-black/60"></div>
                
                {/* Content */}
                <div className="container mx-auto px-4 relative z-10 h-full flex flex-col justify-center">
                  <h1 className="text-5xl md:text-6xl font-extrabold font-poppins mb-6 animate-fadeInUp"
                      style={{ animationDelay: '0.2s' }}>
                    {slide.title}
                  </h1>
                  <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-lg animate-fadeInUp"
                     style={{ animationDelay: '0.4s' }}>
                    {slide.subtitle}
                  </p>
                  <div className="animate-fadeInUp" style={{ animationDelay: '0.6s' }}>
                    <Link
                      to="/products"
                      className="inline-flex items-center gap-2 bg-blue-600 text-white px-8 py-3 rounded-md text-lg font-semibold shadow-lg hover:bg-blue-700 transition-all duration-300 transform hover:scale-105"
                    >
                      Shop Now <HiArrowRight className="w-5 h-5" />
                    </Link>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>
      <section className="py-8 bg-gray-900">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold font-poppins text-white text-center mb-12">
            Featured Products
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            
            {featuredProducts.map(product => (
              <Link 
                key={product.id}
                to={`/products/${product.id}`}
                className="block bg-gray-800 rounded-lg overflow-hidden transition-transform duration-300 hover:scale-105 hover:shadow-lg"
              >
                <div className="w-full aspect-square bg-white p-4">
                  <img
                    src={product.image || 'https://placehold.co/400x400?text=Product'}
                    alt={product.name}
                    className="w-full h-full object-contain"
                  />
                </div>
                
                <div className="p-4 text-center">
                  <h3 className="text-sm font-semibold text-gray-100 truncate">
                    {product.name}
                  </h3>
                  
                  <span className="text-xs text-gray-400 mb-2 block">
                    (Available)
                  </span>
                  
                  <p className="text-lg font-bold text-yellow-500">
                    ${product.price}
                  </p>
                </div>
              </Link>
            ))}
            
          </div>
        </div>
      </section>

    </div> // This is the single closing div for the component
  );
};

export default Home;