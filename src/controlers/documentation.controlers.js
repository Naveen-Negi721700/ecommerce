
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
    import swaggerSpec from "../config/swagger.js";

// Get complete API documentation
const getDocumentation = (req, res) => {
  try {
    return res.status(200).json({
      success: true,
      message: "API documentation fetched successfully",
      documentation: swaggerSpec,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error fetching API documentation",
      error: error.message,
    });
  }
};

// Get basic API information
const getApiInfo = (req, res) => {
  try {
    return res.status(200).json({
      success: true,
      title: "E-Commerce API",
      version: "1.0.0",
      description: "Backend API for E-Commerce website",
      documentationUrl: "/api-docs",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Something went wrong",
      error: error.message,
    });
  }
};

export {
  getDocumentation,
  getApiInfo,
};

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
