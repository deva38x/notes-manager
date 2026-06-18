const jwt = require("jsonwebtoken");
const User = require("../models/User");

const protect = async (req, res, next) => {

  try {

    const token = req.headers.authorization;

    if (!token) {
      return res.status(401).json({
        message: "Not authorized",
      });
    }

    const decoded = jwt.verify(
      token,
      "secretkey"
    );

    req.user = await User.findById(decoded.id);

    next();

  } catch (error) {

    res.status(401).json({
      message: "Token failed",
    });

  }

};

module.exports = protect;