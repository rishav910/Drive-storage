import express from "express";
import multer from "multer";
import supabase from "../config/supabaseClient.js";

const router = express.Router();
const storage = multer.memoryStorage();
const upload = multer({ storage });

router.post("/", upload.any(), async (req, res) => {
  console.log("Files received");

  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const uploadedFiles = [];

    for (const file of req.files) {
      const fileName = `${file.originalname}`;
      console.log(`Uploading: ${file.originalname}`);

      const { data, error } = await supabase.storage
        .from(process.env.SUPABASE_BUCKET)
        .upload(fileName, file.buffer, {
          contentType: file.mimetype,
          upsert: true,
        });

      if (error) {
        console.error("Supabase upload error:", error);
        // Immediately respond and stop loop if upload fails
        return res.status(500).json({ error: "Upload to storage failed" });
      }

      const { data: publicURLData } = supabase.storage
        .from(process.env.SUPABASE_BUCKET)
        .getPublicUrl(fileName);

      uploadedFiles.push({
        fileName,
        url: publicURLData.publicUrl,
      });
    }

    console.log(`✅ Uploaded ${req.files.length} file(s) successfully`);
    return res.status(200).json({
      message: "Upload successful",
      files: uploadedFiles,
    });
  } catch (err) {
    console.error("❌ Upload error:", err);
    // Ensure only one response is sent
    return res.status(500).json({ error: "Upload failed" });
  }
});

export default router;
