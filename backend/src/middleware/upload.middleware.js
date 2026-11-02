import multer from "multer";
import { AppError } from "../utils/AppError.js";

const MAX_DOCUMENTS = 2;
const MAX_DOCUMENT_SIZE = 50 * 1024 * 1024;

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    files: MAX_DOCUMENTS,
    // Multer rejects at the limit; allow one extra byte to accept exactly 50 MB.
    fileSize: MAX_DOCUMENT_SIZE + 1,
  },
}).array("documents", MAX_DOCUMENTS);

/**
 * Parses up to two documents into req.files buffers, each at most 50 MB
 * (100 MB combined). A downstream handler must process the in-memory files.
 */
export function uploadDocuments(req, res, next) {
  upload(req, res, (error) => {
    if (error instanceof multer.MulterError) {
      if (error.code === "LIMIT_FILE_SIZE") {
        return next(new AppError(413, "Each document must be at most 50 MB"));
      }
      if (error.code === "LIMIT_FILE_COUNT") {
        return next(new AppError(400, "Only 2 documents can be uploaded at once"));
      }
      if (error.code === "LIMIT_UNEXPECTED_FILE") {
        return next(
          new AppError(400, 'Upload at most 2 files using the "documents" field'),
        );
      }
      return next(new AppError(400, error.message));
    }
    if (error) {
      return next(error);
    }
    if (req.files?.some((file) => file.size > MAX_DOCUMENT_SIZE)) {
      return next(new AppError(413, "Each document must be at most 50 MB"));
    }
    return next();
  });
}
