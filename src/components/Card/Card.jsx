import React from "react";
import "./Card.css";
import { Link } from "react-scroll";

const Card = ({emoji, heading, detail, color}) => {
  return (
    <div className="card" style={{borderColor: {color}}}> 
      <img src={emoji} alt="" />
      <span>{heading}</span>
      <span>{detail}</span>
     <Link to="contact"><button className="c-button">For more information contact me</button></Link> 
    </div>
  );
};

export default Card;
