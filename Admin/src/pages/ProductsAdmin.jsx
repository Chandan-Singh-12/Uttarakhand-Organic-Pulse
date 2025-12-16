import { useEffect, useState } from "react";
import api from "../services/adminApi";
import AdminNavbar from "../components/AdminNavbar";
import Grid from "@mui/material/Grid";

import {
    Card,
    CardContent,
    Button,
    Typography,
    CardMedia,
    TextField,
    Checkbox,
    FormControlLabel,
    Box,
} from "@mui/material";

// ✅ Grid v2 (IMPORTANT)

const IMAGE_BASE = "http://localhost:8080";


export default function ProductsAdmin() {
    const [products, setProducts] = useState([]);
    const [preview, setPreview] = useState(null);

    const [form, setForm] = useState({
        title: "",
        description: "",
        category: "",
        price: "",
        image: null,
        availableWeights: "",
        isOrganic: false,
    });

    // ================= FETCH PRODUCTS =================
    const fetchProducts = async () => {
        const res = await api.get("/products");
        setProducts(res.data);
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    // ================= IMAGE CHANGE =================
    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setForm({ ...form, image: file });
            setPreview(URL.createObjectURL(file)); // preview ONLY
        }
    };
    // ================= SUBMIT =================
    const handleSubmit = async (e) => {
        e.preventDefault();

        const data = new FormData();
        data.append("title", form.title);
        data.append("description", form.description);
        data.append("category", form.category);
        data.append("price", form.price);
        data.append("availableWeights", form.availableWeights);
        data.append("isOrganic", form.isOrganic);
        data.append("image", form.image); // FILE ✅

        await api.post("/products", data, {
            headers: { "Content-Type": "multipart/form-data" },
        });

        fetchProducts();
        setForm({
            title: "",
            description: "",
            category: "",
            price: "",
            image: null,
            availableWeights: "",
            isOrganic: false,
        });
        setPreview(null);
    };

    // ================= DELETE =================
    const handleDelete = async (id) => {
        await api.delete(`/products/${id}`);
        fetchProducts();
    };

    return (
        <Box sx={{ minHeight: "100vh", backgroundColor: "#f4f6f8" }}>
            <AdminNavbar />

            <Box sx={{ maxWidth: 1200, mx: "auto", p: 3 }}>
                <Typography variant="h4" fontWeight="bold" mb={4}>
                    🛒 Product Management
                </Typography>

                {/* ================= ADD PRODUCT FORM ================= */}
                <Card sx={{ borderRadius: 3, boxShadow: 4, mb: 5 }}>
                    <CardContent>
                        <Typography variant="h6" mb={3}>
                            Add New Product
                        </Typography>

                        <Box component="form" onSubmit={handleSubmit}>
                            <Grid container spacing={2}>
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <TextField
                                        label="Title"
                                        fullWidth
                                        value={form.title}
                                        onChange={(e) =>
                                            setForm({ ...form, title: e.target.value })
                                        }
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 6 }}>
                                    <TextField
                                        label="Category"
                                        fullWidth
                                        value={form.category}
                                        onChange={(e) =>
                                            setForm({ ...form, category: e.target.value })
                                        }
                                    />
                                </Grid>

                                <Grid size={{ xs: 12 }}>
                                    <TextField
                                        label="Description"
                                        fullWidth
                                        multiline
                                        rows={3}
                                        value={form.description}
                                        onChange={(e) =>
                                            setForm({ ...form, description: e.target.value })
                                        }
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 6 }}>
                                    <TextField
                                        label="Price"
                                        type="number"
                                        fullWidth
                                        value={form.price}
                                        onChange={(e) =>
                                            setForm({ ...form, price: e.target.value })
                                        }
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 6 }}>
                                    <TextField
                                        label="Available Weights (500g,1kg)"
                                        fullWidth
                                        value={form.availableWeights}
                                        onChange={(e) =>
                                            setForm({
                                                ...form,
                                                availableWeights: e.target.value,
                                            })
                                        }
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 6 }}>
                                    <Button variant="outlined" component="label" fullWidth>
                                        Upload Image
                                        <input
                                            hidden
                                            type="file"
                                            accept="image/*"
                                            onChange={handleImageChange}
                                        />
                                    </Button>

                                    {preview && (
                                        <Box mt={2}>
                                            <img
                                                src={preview}
                                                alt="Preview"
                                                height="120"
                                                style={{ borderRadius: 10 }}
                                            />
                                        </Box>
                                    )}
                                </Grid>

                                <Grid size={{ xs: 12, md: 6 }}>
                                    <FormControlLabel
                                        control={
                                            <Checkbox
                                                checked={form.isOrganic}
                                                onChange={(e) =>
                                                    setForm({
                                                        ...form,
                                                        isOrganic: e.target.checked,
                                                    })
                                                }
                                            />
                                        }
                                        label="Organic Product"
                                    />
                                </Grid>

                                <Grid size={{ xs: 12 }}>
                                    <Button
                                        type="submit"
                                        variant="contained"
                                        color="success"
                                        fullWidth
                                        size="large"
                                    >
                                        Add Product
                                    </Button>
                                </Grid>
                            </Grid>
                        </Box>
                    </CardContent>
                </Card>

                {/* ================= PRODUCT LIST ================= */}
                <Grid container spacing={3}>
                    {products.map((p) => (
                        <Grid key={p.id} size={{ xs: 12, md: 4 }}>
                            <Card sx={{ borderRadius: 3, boxShadow: 3 }}>
                                <CardContent>
                                    <CardMedia
                                        component="img"
                                        height="160"
                                        image={`${IMAGE_BASE}${p.imageUrl}`}
                                        alt={p.title}
                                        sx={{ borderRadius: 2, mb: 2 }}
                                    />

                                    <Typography variant="h6" fontWeight="bold">
                                        {p.title}
                                    </Typography>

                                    <Typography variant="body2" color="text.secondary">
                                        {p.description}
                                    </Typography>

                                    <Typography mt={1}>
                                        Category: <b>{p.category}</b>
                                    </Typography>

                                    <Typography>Price: ₹{p.price}</Typography>

                                    <Typography>
                                        Weights:{" "}
                                        {Array.isArray(p.availableWeights)
                                            ? p.availableWeights.join(", ")
                                            : p.availableWeights}
                                    </Typography>

                                    <Typography mt={1}>
                                        {p.isOrganic ? "🌱 Organic" : "Non-Organic"}
                                    </Typography>

                                    <Button
                                        variant="contained"
                                        color="error"
                                        fullWidth
                                        sx={{ mt: 2 }}
                                        onClick={() => handleDelete(p.id)}
                                    >
                                        Delete
                                    </Button>
                                </CardContent>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            </Box>
        </Box>
    );
}
