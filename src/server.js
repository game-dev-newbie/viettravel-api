import app from "./app.js";
import "dotenv/config";

const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || "localhost";

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running at http://${HOST}:${PORT}`);
});
