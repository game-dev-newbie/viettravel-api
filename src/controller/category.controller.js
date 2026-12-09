import categories from "../data/categories.js";

const getCategories = async (req, res) => {
  res.status(200).json({
    success: true,
    message: "Success",
    data: categories,
  });
};

export default getCategories;
