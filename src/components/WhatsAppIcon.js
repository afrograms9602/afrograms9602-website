import React from "react";
import { MessageCircle, Phone } from "lucide-react";


const WhatsAppIcon = (props) => 
{
    return (
        <div style = {{ position: "relative" }}>
            <div style = {{ poition:"absolute", top:"0", left:"0" }}>
                <MessageCircle 
                    { ...props.msg }
                />
            </div>
            <div style = {{ position:"absolute", top:"4px", left:"4px" }}>
                <Phone 
                    { ...props.phone }
                />
            </div>
        </div>
    )
}

export default WhatsAppIcon;