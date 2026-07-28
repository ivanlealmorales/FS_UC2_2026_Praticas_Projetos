import { Router } from "express";
import { SucoController } from "../controllers/SucoController";

const router = Router();

router.get("/", SucoController.listar);
router.get("/:id", SucoController.buscarPorId);
router.post("/", SucoController.criar);
router.put("/:id", SucoController.atualizar);
router.delete("/:id", SucoController.deletar);

export default router;
