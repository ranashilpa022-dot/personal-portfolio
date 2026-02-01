import React from "react";
import { BsLinkedin } from "react-icons/bs";
import { BsGithub } from "react-icons/bs";
import { BsMedium } from "react-icons/bs";
import f4 from '../../Assets/image copy 3.png';
import './Home.css';

const Home = () => {
    return(
        <header id='home'>
            <div className="container home_container">
                <h5>Hello, I'm</h5>
                <h1>Shilpa Rana</h1>
                <h5 className="text-light">Frontend Developer | Final Year CSE Student | Learning React & MERN Stack</h5>
                <div className="cta">
                    <a href="/resume/SHILPA RANA RESUME.pdf"
                    download
                    className="btn">
                        Download CV
                    </a>
                    <a href="#contact" className="btn btn-primary">
                        Contact Me
                    </a>
                </div>
                <div className="home_social">
                    <a
                    href="https://www.linkedin.com/in/shilpa-rana-6165082a2/"
                    target="_blank"
                    rel="noreferrer"
                    >
                        <BsLinkedin />
                    </a>

                    <a
                    href="https://github.com/ranashilpa022-dot"
                    target="_blank"
                    rel="noreferrer"
                    >
                        <BsGithub />
                    </a>

                    <a href="">
                        <BsMedium />
                    </a>
                </div>
                <div className="me">
                    <img src={f4} alt="Shilpa" />
                </div>

                <a href="/#contact" className="scroll_down">
                    Scroll Down
                </a>
            </div>
        </header>
    )
}
export default Home;