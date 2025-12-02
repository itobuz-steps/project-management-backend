import Express from "express";
import cors from "cors";

const app = Express();
const port = 3000;

app.use(cors());
app.use(Express.json());

app.get("/", (req, res) => {
  res.json({ status: "running" });
});

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});
