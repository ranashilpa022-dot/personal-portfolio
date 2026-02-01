import React, { useState } from 'react';
import './Navbar.css';
import { AiOutlineHome } from 'react-icons/ai';
import { BiUser } from 'react-icons/bi';
import { FaLaptopCode } from 'react-icons/fa';
import { GoChecklist } from 'react-icons/go';
import { BiMessageSquareDetail } from 'react-icons/bi';



const Navbar = () => {
    const[active, setActive] = useState("#")
    return(
        <nav>
            <a href="#"
            onClickCapture={() => setActive("#")}
            className={active === "#" ? "active" :""}   
            >
                <AiOutlineHome/>
            </a>
            <a href="#about"
            onClickCapture={() => setActive("#about")}
            className={active === "#" ? "active" :""} 
            >
                <BiUser/>
            </a>
            <a href="#experience"
            onClickCapture={() => setActive("#experience")}
            className={active === "#" ? "active" :""} 
            >
                <FaLaptopCode/>
            </a>
            <a href="#projects"
            onClickCapture={() => setActive("#projects")}
            className={active === "#" ? "active" :""}  
            >
                <GoChecklist/>
            </a>
            <a href="#contact"
            onClickCapture={() => setActive("#contact")}
            className={active === "#" ? "active" :""} 
            >
                <BiMessageSquareDetail/>
            </a>
        </nav>
    )
}

export default Navbar;
