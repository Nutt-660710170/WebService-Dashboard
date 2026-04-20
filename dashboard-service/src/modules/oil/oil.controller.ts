import { Request, Response } from "express";
import { getOilPrices } from "./oil.service";

export const getOilPricesController = async (
  req: Request,
  res: Response
) => {
  const data = await getOilPrices();

  res.json({
    status: "success",
    data
  });
};