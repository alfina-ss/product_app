
// import React, { useState } from 'react'
// import TextField from '@mui/material/TextField';
// import Button from '@mui/material/Button';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';

// const Add = () => {
//     const [productTitle, setProductTitle] = useState("");
//     const [productDescription, setProductDescription] = useState("");
//     const [status, setStatus] = useState("");
//     const [image, setImage] = useState("");

//     const navigate = useNavigate()
//     const handleSubmit = async () => {
//         const productData = {
//             title: productTitle,
//             description: productDescription,
//             status: status,
//             image_url: image
//         };

//         try {
//             const res = await axios.post("http://localhost:8000/add", productData);
//             console.log("Product added:", res.data);
//             alert("Product added successfully!");


//             setProductTitle("");
//             setProductDescription("");
//             setStatus("");
//             setImage("");
//             navigate('/')
//         } catch (error) {
//             console.error("Error adding product:", error);
//             alert(" Failed to add product");
//         }
//     };

//     return (
//         <>
//             <br />
//             <TextField
//                 required
//                 label="Product Title"
//                 value={productTitle}
//                 onChange={(e) => setProductTitle(e.target.value)}
//             /><br /><br />

//             <TextField
//                 required
//                 label="Product Description"
//                 value={productDescription}
//                 onChange={(e) => setProductDescription(e.target.value)}
//             /><br /><br />

//             <TextField
//                 required
//                 label="Status"
//                 value={status}
//                 onChange={(e) => setStatus(e.target.value)}
//             /><br /><br />

//             <TextField
//                 required
//                 label="Image URL"
//                 value={image}
//                 onChange={(e) => setImage(e.target.value)}
//             /><br /><br />

//             <Button variant="contained" onClick={handleSubmit}>
//                 Add Product
//             </Button>
//         </>
//     )
// }

// export default Add;


import React, { useState } from 'react'
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Add = () => {
    const [productTitle, setProductTitle] = useState("");
    const [productDescription, setProductDescription] = useState("");
    const [status, setStatus] = useState("");
    const [image, setImage] = useState("");

    const navigate = useNavigate();

    const handleSubmit = async () => {
        const productData = {
            title: productTitle,
            discription: productDescription,
            status: status,
            image_url: image
        };

        try {
            const res = await axios.post("http://localhost:8000/add", productData);
            console.log("Product added:", res.data);
            alert("Product added successfully!");
            setProductTitle("");
            setProductDescription("");
            setStatus("");
            setImage("");
            navigate('/');
        } catch (error) {
            console.error("Error adding product:", error);
            alert("Failed to add product");
        }
    };

    return (
        <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            minHeight="100vh"
            sx={{ backgroundColor: "#f4f6f8" }}
        >
            <Paper
                elevation={3}
                sx={{
                    padding: 4,
                    width: "400px",
                    borderRadius: 3,
                    backgroundColor: "#fff"
                }}
            >
                <Typography variant="h5" gutterBottom align="center" sx={{ fontWeight: "bold" }}>
                    Add New Product
                </Typography>

                <TextField
                    fullWidth
                    required
                    label="Product Title"
                    value={productTitle}
                    onChange={(e) => setProductTitle(e.target.value)}
                    margin="normal"
                />

                <TextField
                    fullWidth
                    required
                    label="Product Description"
                    value={productDescription}
                    onChange={(e) => setProductDescription(e.target.value)}
                    margin="normal"
                    multiline
                    rows={3}
                />

                <TextField
                    fullWidth
                    required
                    label="Status"
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    margin="normal"
                />

                <TextField
                    fullWidth
                    required
                    label="Image URL"
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    margin="normal"
                />

                <Button
                    variant="contained"
                    fullWidth
                    onClick={handleSubmit}
                    sx={{ mt: 2, py: 1.2, fontWeight: "bold" }}
                >
                    Add Product
                </Button>
            </Paper>
        </Box>
    );
};

export default Add;


