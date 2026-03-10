import React from "react";
import photo from "../assets/profile.jpg";

function Hero() {

return(

<div className="hero">

<div className="hero-text">

<h1>Hello I'm Akash</h1>

<h3>Full Stack Developer</h3>

<p>I build modern web applications using React and Spring Boot.</p>

<a href="/resume.pdf" download>
<button className="btn">Download Resume</button>
</a>

</div>

<img src={photo} alt="profile" className="profile"/>

</div>

)

}

export default Hero;