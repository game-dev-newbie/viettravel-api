import places from "../data/places.js";

const placeListFields = [
  "id",
  "name",
  "shortDescription",
  "thumbnailUrl",
  "address",
  "province",
  "latitude",
  "longitude",
  "categoryIds",
  "featured",
];

const normalizeText = (value) =>
  (value ?? "")
    .toLocaleLowerCase("vi")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .trim()
    .replace(/\s+/g, " ");

const invalidQuery = (res, message) =>
  res.status(400).json({
    success: false,
    message,
    data: null,
    error: {
      code: "INVALID_QUERY_PARAMETER",
    },
  });

const isPositiveInteger = (value) =>
  /^\d+$/.test(value.trim()) &&
  Number.isSafeInteger(Number(value)) &&
  Number(value) > 0;

class PlaceController {
  getPlaces = async (req, res) => {
    const query = req.query;

    for (const key of ["category", "province", "search", "featured", "page", "limit"]) {
      if (query[key] !== undefined && typeof query[key] !== "string") {
        return invalidQuery(res, `${key} must be a single string value`);
      }
    }

    for (const key of ["page", "limit"]) {
      if (query[key] !== undefined && !isPositiveInteger(query[key])) {
        return invalidQuery(res, `${key} must be a positive safe integer`);
      }
    }

    const featured = query.featured?.trim().toLowerCase();
    if (featured !== undefined && featured !== "true" && featured !== "false") {
      return invalidQuery(res, "featured must be true or false");
    }

    const page = query.page === undefined ? 1 : Number(query.page);
    const limit = query.limit === undefined ? 5 : Number(query.limit);
    const category = query.category?.trim().toLowerCase();
    const province = normalizeText(query.province);
    const search = normalizeText(query.search);

    const filteredPlaces = places.filter((place) => {
      if (category && !place.categoryIds.includes(category)) return false;
      if (province && normalizeText(place.province) !== province) return false;
      if (featured !== undefined && place.featured !== (featured === "true")) {
        return false;
      }
      if (
        search &&
        ![place.name, place.shortDescription, place.address, place.province].some(
          (value) => normalizeText(value).includes(search),
        )
      ) {
        return false;
      }
      return true;
    });

    const totalItems = filteredPlaces.length;
    const totalPages = Math.ceil(totalItems / limit);
    const startIndex = (page - 1) * limit;
    const data = filteredPlaces
      .slice(startIndex, startIndex + limit)
      .map((place) =>
        Object.fromEntries(placeListFields.map((field) => [field, place[field]])),
      );

    return res.status(200).json({
      success: true,
      message: "Success",
      data,
      pagination: {
        page,
        limit,
        totalItems,
        totalPages,
        hasNextPage: page < totalPages,
      },
    });
  };

  getPlaceById = async (req, res) => {
    const place = places.find((item) => item.id === req.params.id);

    if (place) {
      return res.status(200).json({
        success: true,
        message: "Success",
        data: place,
      });
    }

    return res.status(404).json({
      success: false,
      message: "Place not found",
      data: null,
      error: {
        code: "PLACE_NOT_FOUND",
      },
    });
  };
}
const placeController = new PlaceController();
export default placeController;
