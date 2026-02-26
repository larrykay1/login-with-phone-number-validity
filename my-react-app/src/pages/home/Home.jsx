import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import React, { useState } from "react";
import {Link, useNavigate} from "react-router-dom"
import "./home.css";
import {isValidPhoneNumber, parsePhoneNumber} from 'libphonenumber-js'


function Home() {

    const [phone, setPhone] = useState("");
   
    const navigate = useNavigate()


        function login() {
            console.log(phone);
            if(phone === "" || phone?.length === 0) {
                // console.log(phone);
                 window.alert("The space can't be empty")
                return
            }

            const phoneNumber = parsePhoneNumber("+"+phone)
            if(phoneNumber === undefined){
                window.alert("invalid phone ")
                console.log(phoneNumber);
                
                return
            }
            
            if(!phoneNumber.isValid()){
                window.alert("invalid phone number")
                return
            }

            navigate("/main")


            console.log(phone);
            
            
        }

    return (
        <div className="home">
            <div className="homeWrapper">
                <PhoneInput className="homelog" country={"ng"}  value={phone} onChange={(value)=> setPhone(value)} />
                 <button onClick={login}  style={{
                    border : "1px solid gray",
                    padding: "7px 5px 0",
                    textDecoration: "none",
                    background: "white",
                    borderRadius: "4px"
                 }}>Login</button>
            </div>
           
        </div>
    );
}

export default Home;