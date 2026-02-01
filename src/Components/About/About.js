import React from 'react'
import myImage from '../../Assets/image copy 4.png'
import { GiGraduateCap } from "react-icons/gi";
import { BsTelephoneForward } from 'react-icons/bs'
import { TfiWorld } from 'react-icons/tfi'
import './About.css';


const About = () => {
    return(
        <section id='about'>
            <h5>Get to Know Me</h5>
            <h2>About Me</h2>

            <div className='container about_container'>
                <div className='about_me'>
                    <div className='about_me-image'>
                        <img src={myImage} alt='Yousof'/>
                    </div>
                </div>

                <div className='about_content'>
                    <div className='about_cards'>
                        <article className='about_card'>
                            <GiGraduateCap className='about_icon'/>
                            <h5>Degree</h5>
                            <small>
                                BTech in Computer Science and Engineering
                                <br/>
                                <i>Shri Ram Institute Of Technology Jabalpur</i>
                            </small>
                        </article>
                        <article className='about_card'>
                            <TfiWorld className='about_icon'/>
                            <h5>Location</h5>
                            <small>
                                Adress: Jabalpur, Madhya Pradesh, India
                            </small>
                        </article>
                        <article className='about_card'>
                            <BsTelephoneForward className='about_icon'/>
                            <h5>Contect</h5>
                            <small>
                               <ul>
                                <li>Phone: +91 7879448719</li>
                                <li>Email: ranashilpa022@gmail.com</li>
                               </ul>
                            </small>
                        </article>
                    </div>
                    <p>
                        I am a passionate and dedicated computer science student with a strong foundation in programming, algorithms, and data structures. I have hands-on experience in web development, including front-end and back-end technologies. I am eager to apply my skills and knowledge to real-world projects and contribute to innovative solutions in the tech industry.
                    </p>
                
                </div>
            </div>
        </section>
    )
}

export default About;