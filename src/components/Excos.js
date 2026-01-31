import React from "react";
import '../../app/globals.css';
import { josefin_sans } from '@/src/fonts';


const Excos = (props) => 
{
    return (
        <div className = "flex flex-col items-center">
            <div>
                <h1 className = {`${josefin_sans.className} section-title text-center`}>Excos</h1>
            </div>
            <div className = "px-96">
                <p 
                    className = { `${josefin_sans.className} sub-section-title text-center` }
                    style = {{
                        fontSize: "1.2rem",
                        lineHeight: "1.5rem"
                    }}
                >The Clubset is currently led by a team of excellent young men and women who have distinguished themselves in their various fields as top-notch leaders.</p>
            </div>
        </div>
    );
}

export default Excos;