const Project = require('../models/Project');
const Category = require('../models/Category');

exports.getAllProjects = async (req, res) => {
  try {
    const { categoryId } = req.query;
    let filter = {};

    if (categoryId) {
      filter.categoryId = categoryId;
    }

    const projects = await Project.find(filter)
      .populate('categoryId', 'name slug')
      .sort({ order: 1, createdAt: -1 });

    res.status(200).json({
      success: true,
      data: projects,
    });
  } catch (error) {
    console.error('[Backend] Error fetching projects:', error);
    res.status(500).json({ message: 'Error fetching projects' });
  }
};

exports.getProjectById = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id).populate('categoryId', 'name slug');

    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    res.status(200).json({
      success: true,
      data: project,
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching project' });
  }
};


exports.createProject = async (req, res) => {
  try {
    const {
      title,
      description,
      categoryId,
      role,
      type,
      cameraUsed,
      thumbnailUrl,
      embedCode,
      order,
      featured,
    } = req.body;

    // Required field validation
    if (!title || !description || !categoryId || !embedCode) {
      return res.status(400).json({
        success: false,
        message:
          "Title, description, categoryId, and embedCode are required",
      });
    }

    // Check category existence
    const category = await Category.findById(categoryId);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    // Allow only one featured project
    if (featured === true) {
      const existingFeaturedProject = await Project.findOne({
        featured: true,
      });

      if (existingFeaturedProject) {
        return res.status(409).json({
          success: false,
          message: "Only one featured project is allowed",
        });
      }
    }

    // Create project
    const newProject = await Project.create({
      title: title.trim(),
      description: description.trim(),
      categoryId,
      categoryName: category.name,
      role,
      type,
      cameraUsed,
      thumbnailUrl,
      embedCode,
      featured: featured || false,
      order: order || 0,
    });

    // Populate category
    await newProject.populate("categoryId", "name slug");

    return res.status(201).json({
      success: true,
      message: "Project created successfully",
      data: newProject,
    });
  } catch (error) {
    console.error("[CREATE_PROJECT_ERROR]", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

exports.updateProject = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      title,
      description,
      categoryId,
      role,
      type,
      cameraUsed,
      thumbnailUrl,
      embedCode,
      order,
      featured,
    } = req.body;

    // Find project
    const project = await Project.findById(id);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found',
      });
    }

    // Check category if changed
    if (
      categoryId &&
      categoryId !== project.categoryId.toString()
    ) {
      const category = await Category.findById(categoryId);

      if (!category) {
        return res.status(404).json({
          success: false,
          message: 'Category not found',
        });
      }

      project.categoryId = categoryId;
      project.categoryName = category.name;
    }

    // Handle featured project
    if (featured === true) {
      const existingFeatured = await Project.findOne({
        featured: true,
        _id: { $ne: id },
      });

      if (existingFeatured) {
        return res.status(409).json({
          success: false,
          message:
            'Another project is already featured',
        });
      }
    }

    // Update fields
    project.title = title || project.title;

    project.description =
      description || project.description;

    project.role = role || project.role;

    project.type = type || project.type;

    project.cameraUsed =
      cameraUsed || project.cameraUsed;

    project.thumbnailUrl =
      thumbnailUrl || project.thumbnailUrl;

    project.embedCode =
      embedCode || project.embedCode;

    project.order =
      order !== undefined ? order : project.order;

    project.featured =
      featured !== undefined
        ? featured
        : project.featured;

    await project.save();

    await project.populate(
      'categoryId',
      'name slug'
    );

    return res.status(200).json({
      success: true,
      message: 'Project updated successfully',
      data: project,
    });
  } catch (error) {
    console.error(
      '[Backend] Error updating project:',
      error
    );

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.deleteProject = async (req, res) => {
  try {
    const { id } = req.params;

    const project = await Project.findByIdAndDelete(id);

    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    res.status(200).json({
      success: true,
      message: 'Project deleted successfully',
    });
  } catch (error) {
    console.error('[Backend] Error deleting project:', error);
    res.status(500).json({ message: 'Error deleting project' });
  }
};
exports.getProjectsByCategory = async (req, res) => {
  try {
    const { categoryId } = req.params;

    const projects = await Project.find({ categoryId })
      .select('title description type cameraUsed thumbnailUrl embedCode order createdAt')
      .sort({ order: 1, createdAt: -1 });

    res.status(200).json({
      success: true,
      data: projects,
    });
  } catch (error) {
    console.error('[Backend] Error fetching projects by category:', error);
    res.status(500).json({ message: 'Error fetching projects by category' });
  }
}