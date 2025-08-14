import React from 'react'
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import axios from 'axios'
import { useEffect } from 'react';
import { useState } from 'react';


const Home = () => {
    const [products, setProducts] = useState([])
    useEffect(() => {
        axios.get("http://localhost:8000/")
            .then((response) => {
                setProducts(response.data.products);
            })
            .catch((error) => {
                console.log("error", error);

            })

    })

    const handleDelete = async (id) => {
        try {
            await axios.delete(`http://localhost:8000/delete/${id}`);
            setProducts((prev) => prev.filter((product) => product._id !== id)); 
            alert("Product deleted successfully");
        } catch (error) {
            console.error("Error deleting product:", error);
            alert("Failed to delete product");
        }
    };


// //     // const products = [
// //     //     { productTitle: "Lipstick", description: "Lipstick is a cosmetic product used to apply coloration and texture to lips, often made of wax and oil.", status: "Available", imageURL: "" },
// //     //     { productTitle: "Muskara", description: "It is used to darken, thicken, lengthen, and/or define the eyelashes.", status: "Available", imageURL: "" },
// //     //     { productTitle: "Teddybear", description: "Commercially made, mass-produced teddy bears are predominantly made as toys for children.", status: "out of stock", imageURL: "" }
// //     // ]
    return (
        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            {products.map((product) => (

                <Card sx={{ maxWidth: 345 }}>
                    <CardMedia
                        component="img"
                        sx={{ height: 140 }}
                        image={product.image_url}
                        title={product.title}
                    />
                    <CardContent>
                        <Typography gutterBottom variant="h5" component="div">
                            {product.title}
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                            {product.discription}
                        </Typography>
                        <Typography>{product.status}</Typography>
                    </CardContent>
                    <CardActions>
                        <Button size="small" onClick={() => handleDelete(product._id)}>delete</Button>

                    </CardActions>
                </Card>
            ))}
        </div>


    )
}

export default Home


