import Destination from "../models/Destination.js";

export const getAllDestinations = async (req, res) => {
  try {
    const { category } = req.query;

    const filter = category ? { category } : {};

    const destinations = await Destination.find(filter)
      .sort({ isPopular: -1, rating: -1 });

    res.json({
      success: true,
      destinations,
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

export const getFeaturedDestinations = async () => {
  try {
    return await Destination.find({ isPopular: true })
      .sort({ rating: -1 })
      .limit(4);
  } catch (err) {
    console.error(err);
    return [];
  }
};