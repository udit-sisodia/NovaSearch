import app from "./src/app.js";
import connectToDB from "./src/config/database.js";
const port=3000

connectToDB();

app.listen(port, () => {
  console.log(`Server running on ${port}`);
});
