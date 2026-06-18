
const ContactSubmission = require("../models/ContactSubmission");
const sendContactEmails = require("../utils/sendContactEmails");

exports.submitContact = async (req, res) => {
  try {
    const {
      name,
      email,
      number,
      projectType,
      message,
    } = req.body;

    if (
      !name ||
      !email ||
      !number ||
      !projectType ||
      !message
    ) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const contact = await ContactSubmission.create({
      name,
      email,
      number,
      projectType,
      message,
    });

    // Fire emails
   const clientEmail = await sendContactEmails({
      name,
      email,
      number,
      projectType,
      message,
    });
console.log(clientEmail)
    return res.status(201).json({
      success: true,
      data: contact,
      message: "Inquiry submitted successfully",
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Error submitting inquiry",
    });
  }
};
exports.getAllSubmissions = async (req, res) => {
  try {
    const { status } = req.query;
    let filter = {};

    if (status) {
      filter.status = status;
    }

    const submissions = await ContactSubmission.find(filter).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: submissions,
      count: submissions.length,
    });
  } catch (error) {
    console.error('[Backend] Error fetching submissions:', error);
    res.status(500).json({ message: 'Error fetching submissions' });
  }
};

exports.getSubmissionById = async (req, res) => {
  try {
    const submission = await ContactSubmission.findById(req.params.id);

    if (!submission) {
      return res.status(404).json({ message: 'Submission not found' });
    }

    res.status(200).json({
      success: true,
      data: submission,
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching submission' });
  }
};

exports.updateSubmissionStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, adminNotes } = req.body;

    if (!status || !['pending', 'reviewed', 'responded'].includes(status)) {
      return res.status(400).json({
        message: 'Valid status is required (pending, reviewed, responded)',
      });
    }

    const submission = await ContactSubmission.findByIdAndUpdate(
      id,
      {
        status,
        adminNotes: adminNotes || undefined,
      },
      { new: true, runValidators: true }
    );

    if (!submission) {
      return res.status(404).json({ message: 'Submission not found' });
    }

    res.status(200).json({
      success: true,
      data: submission,
      message: 'Submission updated successfully',
    });
  } catch (error) {
    console.error('[Backend] Error updating submission:', error);
    res.status(500).json({ message: 'Error updating submission' });
  }
};

exports.deleteSubmission = async (req, res) => {
  try {
    const { id } = req.params;

    const submission = await ContactSubmission.findByIdAndDelete(id);

    if (!submission) {
      return res.status(404).json({ message: 'Submission not found' });
    }

    res.status(200).json({
      success: true,
      message: 'Submission deleted successfully',
    });
  } catch (error) {
    console.error('[Backend] Error deleting submission:', error);
    res.status(500).json({ message: 'Error deleting submission' });
  }
};
