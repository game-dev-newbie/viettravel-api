import express from "express";
import cors from "cors";
import morgan from "morgan";
import placeRoutes from "./routes/place.routes.js";
import categoryRoutes from "./routes/category.routes.js";
import provinceRoutes from "./routes/province.routes.js";
import errorHandler from "./middlewares/error.middleware.js";

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Static images
//app.use("/images", express.static("public/images"));

// Test endpoint
app.get("/api/v1/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is running",
    data: {
      status: "OK",
    },
  });
});

app.use("/api/v1/places", placeRoutes);
app.use("/api/v1/categories", categoryRoutes);
app.use("/api/v1/provinces", provinceRoutes);


// Unknown routes
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Endpoint not found",
        data: null,
        error: {
            code: "ENDPOINT_NOT_FOUND"
        }
    });
});

// Error handler
app.use(errorHandler);
export default app;
