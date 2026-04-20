import express from "express";
import cors from "cors";
import oilRoutes from "./modules/oil/oil.routes";
import swaggerUi from "swagger-ui-express";
import YAML from "yamljs";
import path from "path";

const app = express();

app.use(cors());
app.use(express.json());

// routes
app.use("/api/v1/oil", oilRoutes);

// swagger
const swaggerDocument = YAML.load(
  path.join(__dirname, "../docs/swagger.yaml")
);
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

export default app;