
import swaggerSpec from "../config/swagger.js";

// Get API Documentation
export const getDocumentation = async (req, res) => {
  try {
    return res.status(200).json({
      success: true,
      message: "API Documentation fetched successfully",
      documentation: swaggerSpec,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// Get API Information
export const getApiInfo = async (req, res) => {
  try {
    return res.status(200).json({
      success: true,
      name: swaggerSpec.info.title,
      version: swaggerSpec.info.version,
      description: swaggerSpec.info.description,
      totalEndpoints: Object.keys(
        swaggerSpec.paths || {}
      ).length,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
