export const getOilPrices = async () => {
  // mock data (แทน DB ก่อน)
  return [
    {
      name: "Gasohol 95",
      price: 37.25,
      updated_at: new Date()
    },
    {
      name: "Diesel",
      price: 29.94,
      updated_at: new Date()
    }
  ];
};