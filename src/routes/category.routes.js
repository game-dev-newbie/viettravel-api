import express from "express";
const router = express.Router();

import getCategories from "../controller/category.controller.js";

router.get("/", getCategories);

export default router;
