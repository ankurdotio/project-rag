import { Router } from "express";
import { requireOrganizationAuth } from "../middleware/auth.middleware.js";
import { uploadDocuments } from "../middleware/upload.middleware.js";
import { ingestDocument } from "../controller/document.controller.js";

const router = Router();



// Add the ingestion handler after the upload middleware when it is implemented.
router.post("/ingest", requireOrganizationAuth, uploadDocuments,ingestDocument);


export default router;