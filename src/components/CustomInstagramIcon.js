import React from "react";
import { InstagramIcon } from "lucide-react";


const CustomInstagramIcon = (props) => 
{
    return (
        <div style = {{ position: "relative" }}>
            <div style = {{ position:"absolute", top:"-6px", left:"0" }}>
                <InstagramIcon 
                    style = {{ color:"rgb(249, 206, 52)" }}
                    { ...props }
                />
            </div>
            <div style = {{ position:"absolute", top:"-6.5px", left:"1px" }}>
                <InstagramIcon 
                    style = {{ color:"rgb(238, 42, 123)" }}
                    { ...props }
                />
            </div>
            <div style = {{ position:"absolute", top:"-7px", left:"2px" }}>
                <InstagramIcon 
                    style = {{ color:"rgb(98, 40, 215)" }}
                    { ...props }
                />
            </div>
        </div>
    )
}

export default CustomInstagramIcon;