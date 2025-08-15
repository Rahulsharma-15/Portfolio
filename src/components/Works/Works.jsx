import React, { useContext } from "react";
import "./Works.css";
import bootstrap from "../../img/bootstrap.png";
import express from "../../img/express.png";
import react from "../../img/react.png";
import nodejs from "../../img/nodejs.png";
import mongodb from "../../img/mongodb.png";
import { themeContext } from "../../Context";
import { motion } from "framer-motion";
import {Link} from 'react-scroll'
const Works = () => {
  // context
  const theme = useContext(themeContext);
  const darkMode = theme.state.darkMode;

  // transition
  return (
    <div className="works" id="works">
      {/* left side */}
      <div className="w-left">
        <div className="awesome">
          {/* dark Mode */}
          <span style={{ color: darkMode ? "white" : "" }}>
            Works on these technology
          </span>
          <span>App and Softwares</span>
          <spane>
            I’m a passionate MERN Stack Developer dedicated to building modern,
            <br />
           responsive, and high-performance web applications. Leveraging the power of 
            <br />
            MongoDB, Express.js, React.js, and Node.js, I craft full-stack solutions that are both scalable and efficient.
            <br />
           From creating dynamic user interfaces with React and Tailwind CSS to designing powerful backend
            <br />
             APIs with Express and Node, I ensure every line of code serves both functionality and user experience. 

          </spane>
          <Link to="contact" smooth={true} spy={true}>
            <button className="button s-button">Hire Me</button>
          </Link>
          <div
            className="blur s-blur1"
            style={{ background: "#ABF1FF94" }}
          ></div>
        </div>

        {/* right side */}
      </div>
      <div className="w-right">
        <motion.div
          initial={{ rotate: 45 }}
          whileInView={{ rotate: 0 }}
          viewport={{ margin: "-40px" }}
          transition={{ duration: 3.5, type: "spring" }}
          className="w-mainCircle"
        >
          <div className="w-secCircle">
            <img src={bootstrap} alt="" />
          </div>
          <div className="w-secCircle">
            <img src={express} alt="" />
          </div>
          <div className="w-secCircle">
            <img src={react} alt="" />
          </div>{" "}
          <div className="w-secCircle">
            <img src={nodejs} alt="" />
          </div>
          <div className="w-secCircle">
            <img src={mongodb} alt="" />
          </div>
        </motion.div>
        {/* background Circles */}
        <div className="w-backCircle blueCircle"></div>
        <div className="w-backCircle yellowCircle"></div>
      </div>
    </div>
  );
};

export default Works;
