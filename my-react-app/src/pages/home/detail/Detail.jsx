
import { useParams, Link } from "react-router-dom";
import React, { useState, useEffect } from "react";
import "./Detail.css"

function Detail() {
    const [product, setProduct] = useState([]);
    const { id } = useParams()

    console.log({id});
    

    useEffect(() => {
        fetch(`https://fakestoreapi.com/products/${id}`)
            .then(res => res.json())
            .then(data => setProduct(data))
            .catch(err => console.log(err));
    }, []);



    return (
        <div style={{background:"red"}}>
            <div className="detailWrapper">
                <h2>Product Details</h2>
                <h2 style={{ margin: "15px" }}> {product.title}</h2>
                <img src={product.image} width="25%" />
                <p style={{ fontSize: "35px", margin: "5%" }} >${product.price}</p>
                <p style={{ textAlign: "justify", margin: "5%" }}>{product.description}</p>
                <Link to="/" className="detailLink" >Back to home page</Link>
            </div>
        </div>
    )
}

export default Detail;