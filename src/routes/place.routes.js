import express from "express";
import placeController from "../controller/place.controller.js";

const router = express.Router();

router.get("/", placeController.getPlaces);
router.get("/:id", placeController.getPlaceById);

export default router
