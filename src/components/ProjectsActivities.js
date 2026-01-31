import React from "react";
import '../../app/globals.css';
import { Inter } from 'next/font/google';
import { josefin_sans } from '@/src/fonts';


const ProjectActivities = (props) => 
{
    return (
        <div className = "flex flex-column">
            <div className = "grow">
                <h1 className = {`${josefin_sans.className} section-title text-center`}>Projects &amp; Activities</h1>
            </div>
        </div>
    );
}

export default ProjectActivities;