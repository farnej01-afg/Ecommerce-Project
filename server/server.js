import "dotenv/config";
import app from "./app.js";
import connectDB from "./config/db.js";

const port = process.env.PORT || 5000;

async function start() {
  try {
    await connectDB(process.env.MONGO_URI);
    console.log("connected to database");

    // Start server
    app.listen(port, () => {
      console.log("listening on port", port);
    });
  } catch (err) {
    console.error("Initialization error:", err.message);
  }
}

// 4. Run the application
start();
