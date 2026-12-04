import React from "react";
import heroImg from "../../assets/images/image-web-3-mobile.jpg";
import heroImgDktp from "../../assets/images/image-web-3-desktop.jpg";
import "./Hero.scss";
import Button from "../Button/Button";

function Hero() {
  return (
    <section className="hero">
      <img src={heroImg} alt="" className="hero__img" />

      <div className="hero__content">
        <h1 className="hero__title">The Bright Future of Web 3.0?</h1>

        <div className="hero__body">
          <p className="hero__text">
            We dive into the next evolution of the web that claims to put the
            power of the platforms back into the hands of the people. But is it
            really fulfilling its promise?
          </p>

          <Button />
        </div>
      </div>
    </section>
  );
}

export default Hero;
