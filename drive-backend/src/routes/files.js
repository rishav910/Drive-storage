import express from "express";
import supabase from "../config/supabaseClient.js";

const router = express.Router();

// Get all files from Supabase bucket
router.get("/", async (req, res) => {
  try {
    const bucketName = "drive-files"; // ensure this matches your Supabase bucket

    // Fetch list of files from the root of the bucket
    const { data: files, error } = await supabase.storage
      .from(bucketName)
      .list("", { limit: 100, offset: 0 });

    if (error) throw error;

    // Map files to include their public URLs
    const fileList = files.map((file) => {
      const { data: publicUrlData } = supabase.storage
        .from(bucketName)
        .getPublicUrl(file.name);
      // console.log("Public URL: ", publicUrlData);
      return {
        name: file.name,
        id: file.id || null,
        size: file.metadata?.size || 0,
        uploadedAt: file.created_at,
        updatedAt: file.updated_at,
        publicFileUrl: publicUrlData.publicUrl,
      };
    });

    res.status(200).json({ success: true, files: fileList });
  } catch (error) {
    console.error("❌ Error fetching files:", error.message);
    res.status(500).json({ success: false, message: error.message });
  }
});


export default router;