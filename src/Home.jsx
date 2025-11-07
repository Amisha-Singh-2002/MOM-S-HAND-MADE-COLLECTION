import React from "react";
import './Home.css'
import { motion } from "framer-motion";import { useEffect, useRef, useState } from "react";
import HorizontalScrollCarousel from "./HorizontalScrollCarousel";
import Footer from "./Footer";
import SpecialSection from "./SpecialSection";
const Home = () => {
  return (
    <div className="bg-neutral-100">
    <section className="w-full px-8 py-12 grid grid-cols-1 md:grid-cols-2 items-center gap-8 max-w-6xl mx-auto">
      <div>
        <span className="block mb-4 text-xs md:text-sm text-indigo-500 font-medium">
         
        </span>
        <h3 className="text-5xl md:text-5xl font-semibold text-purple-800">
            <span className="typewriter">Heartfelt & Homely!</span>
        </h3>

        <p className="text-base md:text-lg text-purple-900 my-4 md:my-6">
          From Mom’s hands to your heart — every thread tells a story.
        </p>
        
      </div>
      <ShuffleGrid />
    </section>
   
      <HorizontalScrollCarousel/>
      <SpecialSection/>
      <Footer/>
    </div>
  );
};

const shuffle = (array) => {
  let currentIndex = array.length,
    randomIndex;

  while (currentIndex != 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;

    [array[currentIndex], array[randomIndex]] = [
      array[randomIndex],
      array[currentIndex],
    ];
  }

  return array;
};

const squareData = [
  {
    id: 1,
    src: "https://i.etsystatic.com/18651901/r/il/950ebd/2744177568/il_570xN.2744177568_11og.jpg",
  },
  {
    id: 2,
    src: "https://i.etsystatic.com/21078019/r/il/e7461f/3859828661/il_fullxfull.3859828661_2pp6.jpg",
  },
  {
    id: 3,
    src: "https://tse3.mm.bing.net/th/id/OIP.j73aaK8z3rIeqZ6c7W-YUwHaHa?r=0&w=500&h=500&rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  {
    id: 4,
    src: "https://i.etsystatic.com/27368197/r/il/23c676/5269455984/il_fullxfull.5269455984_m2wy.jpg",
  },
  {
    id: 5,
    src: "https://tse1.mm.bing.net/th/id/OIP.FXj4_JMtmofL_0rwfCc0gwHaNK?r=0&w=1588&h=2822&rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  {
    id: 6,
    src:"https://tse1.mm.bing.net/th/id/OIP.XuOnHfgAzaTpBtepURHpjQHaHa?r=0&w=1080&h=1080&rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  {
    id: 7,
    src:"https://i.etsystatic.com/18398586/r/il/385362/2271053317/il_fullxfull.2271053317_6x3r.jpg",
  },
  {
    id: 8,
    src: "https://i.etsystatic.com/27240123/r/il/a9ea50/3232921169/il_300x300.3232921169_9dgj.jpg",
  },
  {
    id: 9,
    src: "https://tse4.mm.bing.net/th/id/OIP.6whL3M12DzXmcz1RYczkKQHaE3?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  {
    id: 10,
    src:"https://www.hellolidy.com/wp-content/uploads/2025/03/Macrame-Bags-Free-Patterns-7.jpg",
  },
  {
    id: 11,
    src:"https://i.etsystatic.com/16299614/r/il/3143d2/3275956303/il_794xN.3275956303_h6wu.jpg",
  },
  {
    id: 12,
    src: "https://tse4.mm.bing.net/th/id/OIP.43ow8fGoJvp5x0LBwWR8ogHaJ4?r=0&w=1140&h=1520&rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  {
    id: 13,
    src: "https://i.etsystatic.com/25022863/r/il/1c08b5/5192276073/il_1080xN.5192276073_c4wm.jpg",
  },
  {
    id: 14,
    src:"https://www.aariworkblouse.com/wp-content/uploads/2020/10/aariwork-blouse-bridal-blouse-design179-819x1024.jpg",
  },
  {
    id: 15,
    src: "https://www.pngitem.com/pimgs/m/161-1614459_kurti-png-transparent-png.png",
  },
  {
    id: 16,
    src: "https://cf-assets-thredup.thredup.com/assets/545048855/xlarge.jpg",
  },
];

const generateSquares = () => {
  return shuffle(squareData).map((sq) => (
    <motion.div
      key={sq.id}
      layout
      transition={{ duration: 1.5, type: "spring" }}
      className="w-full h-full"
      style={{
        backgroundImage: `url(${sq.src})`,
        backgroundSize: "cover",
      }}
    ></motion.div>
  ));
};

const ShuffleGrid = () => {
  const timeoutRef = useRef(null);
  const [squares, setSquares] = useState(generateSquares());

  useEffect(() => {
    shuffleSquares();

    return () => clearTimeout(timeoutRef.current);
  }, []);

  const shuffleSquares = () => {
    setSquares(generateSquares());

    timeoutRef.current = setTimeout(shuffleSquares, 3000);
  };

  return (
    <div className="grid grid-cols-4 grid-rows-4 h-[450px] gap-1">
      {squares.map((sq) => sq)}
    </div>
  );
};


export default Home;