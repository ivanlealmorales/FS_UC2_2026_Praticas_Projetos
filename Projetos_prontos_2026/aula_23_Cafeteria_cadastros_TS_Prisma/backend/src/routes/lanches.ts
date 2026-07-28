import { Router } from "express";
import { LancheController } from "../controllers/LancheController";

const router = Router();

router.get("/", LancheController.listar);
router.get("/:id", LancheController.buscarPorId);
router.post("/", LancheController.criar);
router.put("/:id", LancheController.atualizar);
router.delete("/:id", LancheController.deletar);

export default router;
