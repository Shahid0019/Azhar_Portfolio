const Photo = require("../models/Photo");

// CREATE PHOTO
const createPhoto = async (req, res) => {
  try {
    const { name, description, imageUrl } = req.body;
    const uploadedImageUrl = req.file?.path || imageUrl;

    if (!name) {
      return res.status(400).json({
        success: false,
        message: "Name is required",
      });
    }

    if (!uploadedImageUrl) {
      return res.status(400).json({
        success: false,
        message: "Image URL is required",
      });
    }

    const photo = await Photo.create({
      name,
      description,
      imageUrl: uploadedImageUrl,
    });

    res.status(201).json({
      success: true,
      message: "Photo uploaded successfully",
      photo,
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
    const updateData = {
      name: req.body.name,
      description: req.body.description,
    };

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