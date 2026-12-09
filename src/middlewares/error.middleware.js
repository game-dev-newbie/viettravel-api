const errorHandler = (err, req, res, next) => {
  console.error(err);

  res.status(500).json({
    success: false,
    message: "Internal server error",
    data: null,
    error: {
      code: "INTERNAL_ERROR",
    },
  });
};

export default errorHandler;
