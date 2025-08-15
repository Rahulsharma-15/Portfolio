import React, { useContext } from "react";
import "./Portfolio.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper"; // ✅ Autoplay module
import "swiper/css";

import tours from "../../img/tours.png";
import startup from "../../img/startup.png";
import park from "../../img/park.png";
import gym from "../../img/gym.png";
import { themeContext } from "../../Context";

const Portfolio = () => {
  const theme = useContext(themeContext);
  const darkMode = theme.state.darkMode;

  return (
    <div className="portfolio" id="portfolio">
      <span style={{ color: darkMode ? "white" : "" }}>Recent Projects</span>
      <span>Portfolio</span>

      <Swiper
        modules={[Autoplay]}
        spaceBetween={30}
        slidesPerView={3}
        grabCursor={true}
        loop={true}
        autoplay={{
          delay: 2000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        speed={1000}
        className="portfolio-slider"
      >
        <SwiperSlide><a href="https://jarokhatours.netlify.app/"><img src={tours} alt="" /></a></SwiperSlide>
        <SwiperSlide><a href="https://devignify.netlify.app/"><img src={startup} alt="" /></a></SwiperSlide>
        <SwiperSlide><a href="https://myfitnessclub.netlify.app/"><img src={gym} alt="" /></a></SwiperSlide>
        <SwiperSlide><a href="#"><img src={park} alt="" /></a></SwiperSlide>
      </Swiper>
    </div>
  );
};

export default Portfolio;
