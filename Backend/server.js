import app from "./src/app.js";
import connectToDB from "./src/config/database.js";
// import {testAi} from "./src/services/ai.service.js";
const port=3000

connectToDB();

app.listen(port, () => {
  console.log(`Server running on ${port}`);
});
