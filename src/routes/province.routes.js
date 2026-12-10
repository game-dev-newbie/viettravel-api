import express from "express";
import getProvinces from "../controller/province.controller.js";

const router = express.Router();

router.get("/", getProvinces);

export default router;
