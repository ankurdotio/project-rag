import { Router } from "express";
import { requireOrganizationAuth } from "../middleware/auth.middleware.js";
import { uploadDocuments } from "../middleware/upload.middleware.js";

const router = Router();



// Add the ingestion handler after the upload middleware when it is implemented.
router.post("/ingest", requireOrganizationAuth, uploadDocuments);


export default router;