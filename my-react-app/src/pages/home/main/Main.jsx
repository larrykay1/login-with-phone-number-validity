import React, { useState, useEffect } from "react"
import { Link, useNavigate } from "react-router-dom"
import "./main.css"

function Main() {
    const [products, setProduct] = useState([]);

    const navigate = useNavigate()

    function itemDetail(id) {
        navigate(`/main/${id}`)

    }


    useEffect(() => {
        fetch("https://fakestoreapi.com/products?limit=5")
            .then(res => res.json())
            .then(data => setProduct(data))
            .catch(err => console.log(err));
    }, []);

    return (
        <div style={{background:"red",padding:"5%",color:"white"}}>
            <h2 style={{textAlign:"center"}}>Product List</h2>
            <div className="mainProd">
                {products.map((item) => {
                    return (
                        <div key={item.id}>
                            <h3 style={{margin:"15px"}}>{item.title.substring(0,20)}...</h3>
                            <img src={item.image} width="100" />
                            <p style={{margin:"15px"}}>$({item.price})</p>
                            <button onClick={() => itemDetail(item.id)} className="homeBtn">Check Details</button>
                            <Link to="/" className="linkHome">Home page</Link>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default Main;