const authService = require("./auth.service");

const asyncHandler = require("../../utils/asyncHandler");

const {mapUser} = require("../../mappers/user.mapper");

const signup = asyncHandler(async (req, res) => {

    const { user, token } =
        await authService.registerUser(req.body);

    const { mapUser } = require("../../mappers/user.mapper");

    res.status(201).json({

        success: true,

        message: "User registered successfully.",

        data: {

            user: mapUser(user),

            token,

        },

    });

});

const login = asyncHandler(async (req, res) => {

  const { user, token } =
    await authService.loginUser(req.body);

  const { mapUser } = require("../../mappers/user.mapper");;

  res.status(200).json({
    success: true,
    message: "Login successful.",
    data: {
      user: mapUser(user),
      token,
    },
  });

});


const getCurrentUser = asyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,
    data: mapUser(req.user),
  });
});

module.exports = {
    signup,
    login,
    getCurrentUser,
};