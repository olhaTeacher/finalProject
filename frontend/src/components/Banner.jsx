import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  container,
  formContainer,
  geometricOverlay,
  glassBox,
  headerText,
  imageSection,
  imageStyle,
  imageWrapper,
  inputField,
  inputWrapper,
  overlayEffect,
  paragraphText,
  searchButton,
  subHeader,
} from '../assets/dummystyles';
import { Search } from 'lucide-react';
import { words } from '../assets/dummydata';
import img from '../assets/banner1.png';

const Banner = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentWorld, setCurrentWorld] = useState(0);

  const navigate = useNavigate();
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWorld((prev) => (prev + 1) % words.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/books?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };
  return (
    <div className={container}>
      <div className={glassBox}>
        <div className={geometricOverlay}>
          <div className="absolute -top-10 -right-10 md:-top-20 md:-right-20 w-48 h-48 md:w-96 md:h-96 bg-[#F8FFAE]/10 rounded-full blur-xl md:blur-3xl" />
          <div className="absolute -bottom-20 -left-20 md:-bottom-40 md:-left-40 w-40 h-40 md:w-80 md:h-80 bg-[#43C6AC]/10 rounded-full blur-xl md:blur-3xl" />
        </div>
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Text */}
          <div className="space-y-6 md:space-y-8">
            <div className="space-y-4 md:space-y-6">
              <h1 className={headerText}>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2B5876] to-[#43C6AC]">
                  Книги твоєї мрії
                </span>
                <br />
                <span className={subHeader}>Насолодися читанням</span>
              </h1>
              <p className={paragraphText}>
                Lorem ipsum, dolor sit amet consectetur adipisicing elit. Incidunt cumque provident
                necessitatibus tempore consectetur placeat quas doloribus at distinctio qui numquam
                quo, hic explicabo voluptas repellendus fugiat illo quisquam ullam.
              </p>
            </div>

            <form onSubmit={handleSearch} className="space-y-6 md:space-y-6">
              <div className={formContainer}>
                <div className={inputWrapper}>
                  <div className="absolute inset-0 bg-white/90 rounded-lg md:rounted-x1 shadow-sm" />
                  <div className="relative flex items-center">
                    <Search className="ml-4 md:ml-5 w-5 h-5 md:w-6 md:h-6 text-gray-600 group-focus-within: text-[#2B5876]" />

                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search ..."
                      className={inputField}
                    />
                  </div>
                </div>

                <button type="submit" className={searchButton}>
                  <Search className="w-4 h-4 md:w-5 md:h-5" />
                  <span className="sr-only">Пошук</span>
                </button>
              </div>
            </form>
          </div>
          <div className={imageSection}>
            <div className={imageWrapper}>
              <img src={img} alt="Banner img" className={imageStyle} />
              <div className={overlayEffect}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
