import places from "../data/places.js";

const getProvinces = async (req, res) => {
  const provinces = [
    ...new Set(
      places
        .map((place) => place.province)
        .filter((province) => typeof province === "string")
        .map((province) => province.trim())
        .filter((province) => province.length > 0),
    ),
  ];

  return res.status(200).json({
    success: true,
    message: "Success",
    data: provinces,
  });
};

export default getProvinces;
