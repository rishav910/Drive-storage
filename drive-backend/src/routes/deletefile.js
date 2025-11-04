import express from "express";
import supabase from "../config/supabaseClient.js";

const router = express.Router();

router.delete("/:fileName", async (req, res) => {
  const { fileName } = req.params;

  try {
    const { error } = await supabase
      .storage
      .from("drive-files")
      .remove([fileName]); // pass array of files to delete

    if (error) throw error;

    res.status(200).json({ message: "File deleted successfully" });
    console.log(`🗑️ ${fileName} deleted successfully`);
  } catch (error) {
    console.error("Error deleting file:", error.message);
    res.status(500).json({ error: "Error deleting file" });
  }
});

export default router;
