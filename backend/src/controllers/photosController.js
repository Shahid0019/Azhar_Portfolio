const path = require("path");
const Photo = require("../models/Photo");

// Derive a display name from an uploaded file's original name or a URL
const deriveName = (source) => {
  const base = path.parse(source.split("/").pop() || source).name;
  const cleaned = base.replace(/[-_]+/g, " ").trim();
  return cleaned || "Untitled";
};

// CREATE PHOTO(S)
const createPhoto = async (req, res) => {
  try {
    const files = req.files || [];
    const { imageUrl } = req.body;

    if (files.length === 0 && !imageUrl) {
      return res.status(400).json({
        success: false,
        message: "At least one image file or an image URL is required",
      });
    }

    let photos;

    if (files.length > 0) {
      photos = await Photo.insertMany(
        files.map((file) => ({
          name: deriveName(file.originalname),
          imageUrl: file.path,
        }))
      );
    } else {
      photos = [
        await Photo.create({
          name: deriveName(imageUrl),
          imageUrl,
        }),
      ];
    }

    res.status(201).json({
      success: true,
      message: `${photos.length} photo${photos.length > 1 ? "s" : ""} uploaded successfully`,
      photos,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET ALL PHOTOS
const getAllPhotos = async (req, res) => {
  try {
    const photos = await Photo.find().sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      photos,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// UPDATE PHOTO
const updatePhoto = async (req, res) => {
  try {
    const updateData = {};

    if (req.file) {
      updateData.imageUrl = req.file.path;
    } else if (req.body.imageUrl) {
      updateData.imageUrl = req.body.imageUrl;
    }

    const photo = await Photo.findByIdAndUpdate(
      req.params.id,
      updateData,
      {
        new: true,
      }
    );

    res.status(200).json({
      success: true,
      photo,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// DELETE PHOTO
const deletePhoto = async (req, res) => {
  try {
    await Photo.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Photo deleted",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createPhoto,
  getAllPhotos,
  updatePhoto,
  deletePhoto,
};
