import { Router } from "express";
import menuRoutes from "./menu";
import lanchesRoutes from "./lanches";
import sucosRoutes from "./sucos";
import clientesRoutes from "./clientes";

const router = Router();

router.use("/menu", menuRoutes);
router.use("/lanches", lanchesRoutes);
router.use("/sucos", sucosRoutes);
router.use("/clientes", clientesRoutes);

export default router;
