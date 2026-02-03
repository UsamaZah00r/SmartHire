import multer from "multer";

// ✅ Use memory storage (no temp folder, no ENOENT)
const storage = multer.memoryStorage();

export const upload = multer({ storage });
