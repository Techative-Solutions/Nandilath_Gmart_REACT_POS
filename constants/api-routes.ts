
const apiBaseUrl = "https://localhost:7131";

export const API_ROUTES = {


  apiBaseUrl,

  auth: {
    login: `${apiBaseUrl}/api/Login`,
    logout: `${apiBaseUrl}/api/auth/logout`,
    session: `${apiBaseUrl}/api/auth/session`,
  },

  StockTransfer: {
    whs: `${apiBaseUrl}/api/StockTransfer/FillStockWarehouse`,
    dsResponse: `${apiBaseUrl}/api/StockTransfer/DSStockTransferResponse`,
    findPopup: `${apiBaseUrl}/api/StockTransfer/FindPoup`,
    findResponse: `${apiBaseUrl}/api/StockTransfer/FindStockTransferResponse`,
    batchDetails: `${apiBaseUrl}/api/StockTransfer/GetStockTransferBatchDetails`,
    save: `${apiBaseUrl}/api/StockTransfer/SaveStockTransfer`,

  },

  DamageStockTransfer: {
    Fromwhs: `${apiBaseUrl}/api/DamageStock/FromWarehouse`,
      Tomwhs: `${apiBaseUrl}/api/DamageStock/ToWarehouse`,
    findPopup: `${apiBaseUrl}/api/DamageStock/FindPoup`,
    findResponse: `${apiBaseUrl}/api/DamageStock/FindStockTransferResponse`,
    batchDetails: `${apiBaseUrl}/api/DamageStock/GetStockTransferSerialDetails`,
    save: `${apiBaseUrl}/api/DamageStock/SaveStockTransfer`,
    brand : `${apiBaseUrl}/api/DamageStock/FillDStockBrand`,
   
  },
  customers: "/api/customers/codes",
  customerDetails: "/api/Customers/custCode",
  getSalesEmployee: "/api/Common/salesEmp",

  searchItems: "/api/SalesOrder/ItemSearch",
  getItemDetails: "/api/Common/select",

  getGSTType: "/api/Common/GSTType",
  getPlaceOfSupply: "/api/Common/PlaceOfSupply",
  getDeliveryWarehouses: "/api/Common/delivery",
  getTypeOfCredit: "/api/Common/FillTypeOfCredit",
  getShippingTypes: "/api/Common/FillShipingType",
  getApproval: "/api/Common/FillApproval",

  orders: "/api/orders",
  transactions: "/api/transactions",
  getSOTypes: "/api/Report/",
  getRepDocStatus: "/api/Report/DocStatus",
  documentModules: {
    salesOrder: "SalesOrder",
    salesInvoice: "SalesInvoice",
    salesQuotation: "SalesQuotation",
  },
  userDefaults: "TCR1",
  customerSearch: {
    minCharacters: 2,
    debounceMs: 300,
  },
} as const;
