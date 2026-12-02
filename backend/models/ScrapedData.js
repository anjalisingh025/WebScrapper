import mongoose from "mongoose";

const scrapedDataSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    url: {
      type: String,
      required: [true, "Website URL is required"],
      trim: true,
    },
    pageTitle: {
      type: String,
      default: "Untitled Page",
    },
    scrapedDate: {
      type: String,
      required: true,
    },
    headings: {
      type: [String],
      default: [],
    },
    links: {
      type: [String],
      default: [],
    },
    products: [
      {
        name: String,
        price: String,
      },
    ],
  },
  { collection: "scraped_data", timestamps: true }
);

export default mongoose.model("ScrapedData", scrapedDataSchema);