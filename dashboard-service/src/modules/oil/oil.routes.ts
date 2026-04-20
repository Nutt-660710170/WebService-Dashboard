import { Router } from "express";
import { getOilPricesController } from "./oil.controller";

const router = Router();

router.get("/", getOilPricesController);

export default router;