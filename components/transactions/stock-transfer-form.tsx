// "use client";

// import { Button } from "@/components/ui/button";
// import { Input, Select } from "@/components/ui/fields";
// import { Icon } from "@/components/ui/icon";
// import { FormTabs } from "@/components/ui/form-tabs";
// import { useToast } from "@/hooks/use-toast";
// import { useEffect, useMemo, useState, type FormEvent } from "react";
// import {
//   searchStockSupplierByName,
//   searchStockSupplierByCode,
//   type StockSupplier,
// } from "@/services/stock-supplier";
// import type {
//   BusinessTransaction,
//   CreateBusinessTransactionInput,
//   StockTransferDetails,
//   StockTransferRow,
// } from "@/types/pos";

// type StockTransferFormProps = {
//   currentDate: string;
//   existingTransfers: BusinessTransaction[];
//   onCancel: () => void;
//   onFindTransfer: (record: BusinessTransaction) => void;
//   onSave: (input: CreateBusinessTransactionInput) => Promise<void>;
// };



// const products = [
//   { code: "ITM-001", name: "Grocery item" },
//   { code: "ITM-002", name: "Household item" },
//   { code: "ITM-003", name: "Kitchen item" },
//   { code: "ITM-004", name: "Cleaning item" },
//   { code: "ITM-005", name: "Personal care item" },
// ];

// export function StockTransferForm({
//   currentDate,
//   existingTransfers,
//   onCancel,
//   onFindTransfer,
//   onSave,
// }: StockTransferFormProps) {
//   const { notify } = useToast();
//   const [supplierCode, setSupplierCode] = useState("");
//   const [name, setName] = useState("");
//   const [fromWarehouse, setFromWarehouse] = useState<string>("TCR1-EGD");
//   const [toWarehouse, setToWarehouse] = useState<string>("TCR1-JMJ");
//   const [postingDate, setPostingDate] = useState(currentDate);
//   const [documentDate, setDocumentDate] = useState(currentDate);
//   const [serialNumber, setSerialNumber] = useState("");
//   const [inTransitDocumentNumber, setInTransitDocumentNumber] = useState("");
//   const [itemCode, setItemCode] = useState("");
//   const [itemQuery, setItemQuery] = useState("");
//   const [quantity, setQuantity] = useState("1");
//   const [rows, setRows] = useState<StockTransferRow[]>([]);
//   const [modeOfTransport, setModeOfTransport] = useState("");
//   const [mobileNumber, setMobileNumber] = useState("");
//   const [licenseNumber, setLicenseNumber] = useState("");
//   const [vehicleNumber, setVehicleNumber] = useState("");
//   const [driverName, setDriverName] = useState("");
//   const [remarks, setRemarks] = useState("");
//   const [searchNumber, setSearchNumber] = useState("");
//   const [saving, setSaving] = useState(false);
//   const [supplierSuggestions, setSupplierSuggestions] =
//     useState<StockSupplier[]>([]);

//   const [supplierLoading, setSupplierLoading] = useState(false);

//   const [supplierDropdownOpen, setSupplierDropdownOpen] =
//     useState(false);

//   const [supplierSearchType, setSupplierSearchType] =
//     useState<"code" | "name">("name");

//   const [warehouses, setWarehouses] = useState<StockWarehouse[]>([]);

//   const [warehouseLoading, setWarehouseLoading] = useState(false);

//   const matchingProducts = useMemo(() => {
//     const query = itemQuery.trim().toLowerCase();
//     return products.filter((product) =>
//       !query || [product.code, product.name].some((value) => value.toLowerCase().includes(query)),
//     );
//   }, [itemQuery]);
//   const totalQuantity = rows.reduce((sum, row) => sum + row.quantity, 0);

//   function addItem() {
//     const product = products.find((candidate) => candidate.code === itemCode) ??
//       products.find((candidate) =>
//         candidate.code.toLowerCase() === itemQuery.trim().toLowerCase() ||
//         candidate.name.toLowerCase() === itemQuery.trim().toLowerCase(),
//       );
//     const itemQuantity = Number(quantity);
//     if (!product) {
//       notify("Select an item from the demo item catalog.");
//       return;
//     }
//     if (!Number.isFinite(itemQuantity) || itemQuantity <= 0 || itemQuantity > 1_000_000) {
//       notify("Enter a valid transfer quantity.");
//       return;
//     }
//     if (rows.length >= 50) {
//       notify("A stock transfer can contain at most 50 item rows.");
//       return;
//     }
//     setRows((current) => [
//       ...current,
//       {
//         lineId: Math.max(0, ...current.map((row) => row.lineId)) + 1,
//         itemCode: product.code,
//         itemName: product.name,
//         quantity: itemQuantity,
//       },
//     ]);
//     setItemCode("");
//     setItemQuery("");
//     setQuantity("1");
//   }

//   function createSerial() {
//     setSerialNumber(
//       `ST-${currentDate.replace(/-/g, "")}-${String(existingTransfers.length + 1).padStart(3, "0")}`,
//     );
//   }

//   function handleSelectSupplier(supplier: StockSupplier) {
//     setSupplierCode(supplier.supplierCode);
//     setName(supplier.supplierName);

//     setSupplierSuggestions([]);
//     setSupplierDropdownOpen(false);
//   }

//   async function handleSupplierSearch(
//     value: string,
//     searchType: "code" | "name"
//   ) {
//     const searchValue = value.trim();

//     if (searchValue.length < 2) {
//       setSupplierSuggestions([]);
//       setSupplierDropdownOpen(false);
//       return;
//     }

//     try {
//       setSupplierLoading(true);
//       setSupplierSearchType(searchType);

//       let result: StockSupplier[];

//       if (searchType === "code") {
//         result = await searchStockSupplierByCode(
//           searchValue,
//           ""
//         );
//       } else {
//         result = await searchStockSupplierByName(
//           "",
//           searchValue
//         );
//       }

//       setSupplierSuggestions(result);
//       setSupplierDropdownOpen(result.length > 0);
//     } catch (error) {
//       console.error("Supplier search error:", error);

//       setSupplierSuggestions([]);
//       setSupplierDropdownOpen(false);

//       notify("Unable to search suppliers.");
//     } finally {
//       setSupplierLoading(false);
//     }
//   }

//   function searchTransfer() {
//     const query = searchNumber.trim().toLowerCase();
//     if (!query) {
//       notify("Enter a stock transfer number to search.");
//       return;
//     }
//     const record = existingTransfers.find((item) =>
//       item.id.toLowerCase() === query ||
//       item.stockTransfer?.serialNumber.toLowerCase() === query ||
//       item.reference.toLowerCase() === query,
//     );
//     if (!record) {
//       notify("No stock transfer found with that number.");
//       return;
//     }
//     onFindTransfer(record);
//   }

//   async function submit(event: FormEvent<HTMLFormElement>) {
//     event.preventDefault();
//     if (fromWarehouse === toWarehouse) {
//       notify("Choose different source and destination warehouses.");
//       return;
//     }
//     if (!rows.length || rows.some((row) =>
//       !row.itemCode.trim() || !row.itemName.trim() ||
//       !Number.isFinite(row.quantity) || row.quantity <= 0,
//     )) {
//       notify("Add at least one item and check each transfer quantity.");
//       return;
//     }
//     if (!postingDate || !documentDate) {
//       notify("Choose valid posting and document dates.");
//       return;
//     }

//     const stockTransfer: StockTransferDetails = {
//       supplierCode: supplierCode.trim(),
//       name: name.trim(),
//       fromWarehouse,
//       toWarehouse,
//       inTransitDocumentNumber: inTransitDocumentNumber.trim(),
//       postingDate,
//       documentDate,
//       serialNumber: serialNumber.trim(),
//       rows,
//       modeOfTransport,
//       mobileNumber: mobileNumber.trim(),
//       licenseNumber: licenseNumber.trim(),
//       vehicleNumber: vehicleNumber.trim(),
//       driverName: driverName.trim(),
//       remarks: remarks.trim(),
//     };

//     setSaving(true);
//     try {
//       await onSave({
//         party: name.trim() || `${fromWarehouse} → ${toWarehouse}`,
//         amount: totalQuantity,
//         date: postingDate,
//         reference: inTransitDocumentNumber.trim() || serialNumber.trim() || "Stock Transfer",
//         details: `${rows.length} item${rows.length === 1 ? "" : "s"} · ${totalQuantity} units`,
//         stockTransfer,
//       });
//     } finally {
//       setSaving(false);
//     }
//   }

//   return (
//     <form noValidate className="grpo-form stock-transfer-form" onSubmit={submit}>
//       <FormTabs>
//         <section className="grpo-section">
//           <h3>Transfer and document details</h3>
//           <div className="stock-transfer-fields">
//             <div className="stock-transfer-supplier">

//               {/* Supplier Code */}
//               <div className="form-field supplier-search-field">
//                 <label htmlFor="supplier-code">
//                   Supplier code
//                 </label>

//                 <Input
//                   id="supplier-code"
//                   value={supplierCode}
//                   onChange={(event) => {
//                     const value = event.target.value;

//                     setSupplierCode(value);
//                     setName("");

//                     setSupplierSearchType("code");

//                     handleSupplierSearch(value, "code");
//                   }}
//                   onFocus={() => {
//                     if (supplierSuggestions.length > 0) {
//                       setSupplierDropdownOpen(true);
//                     }
//                   }}
//                   maxLength={50}
//                   placeholder="Search supplier code"
//                 />

//                 {supplierSearchType === "code" &&
//                   supplierDropdownOpen &&
//                   supplierSuggestions.length > 0 && (
//                     <div className="supplier-suggestion-list">

//                       {supplierSuggestions.map((supplier) => (
//                         <button
//                           key={supplier.supplierCode}
//                           type="button"
//                           className="supplier-suggestion-item"
//                           onClick={() =>
//                             handleSelectSupplier(supplier)
//                           }
//                         >
//                           <strong>{supplier.supplierCode}</strong>

//                           <span>{supplier.supplierName}</span>
//                         </button>
//                       ))}

//                     </div>
//                   )}
//               </div>

//               {/* Supplier Name */}
//               <div className="form-field supplier-search-field">
//                 <label htmlFor="supplier-name">
//                   Supplier name
//                 </label>

//                 <Input
//                   id="supplier-name"
//                   value={name}
//                   onChange={(event) => {
//                     const value = event.target.value;

//                     setName(value);
//                     setSupplierCode("");

//                     setSupplierSearchType("name");

//                     handleSupplierSearch(value, "name");
//                   }}
//                   onFocus={() => {
//                     if (supplierSuggestions.length > 0) {
//                       setSupplierDropdownOpen(true);
//                     }
//                   }}
//                   maxLength={100}
//                   placeholder="Search supplier name"
//                 />

//                 {supplierSearchType === "name" &&
//                   supplierDropdownOpen &&
//                   supplierSuggestions.length > 0 && (
//                     <div className="supplier-suggestion-list">

//                       {supplierSuggestions.map((supplier) => (
//                         <button
//                           key={supplier.supplierCode}
//                           type="button"
//                           className="supplier-suggestion-item"
//                           onClick={() =>
//                             handleSelectSupplier(supplier)
//                           }
//                         >
//                           <strong>{supplier.supplierCode}</strong>

//                           <span>{supplier.supplierName}</span>
//                         </button>
//                       ))}

//                     </div>
//                   )}
//               </div>

//               {supplierLoading && (
//                 <div className="supplier-loading">
//                   Searching suppliers...
//                 </div>
//               )}

//             </div>
//             <div className="stock-transfer-serial">
//               <Button type="button" variant="secondary" onClick={createSerial}>Serial</Button>
//             </div>
//             <label className="form-field"><span>From Whs</span><Select value={fromWarehouse} onChange={(event) => setFromWarehouse(event.target.value)}>{warehouses.map((warehouse) => <option key={warehouse}>{warehouse}</option>)}</Select></label>
//             <label className="form-field"><span>To Whs</span><Select value={toWarehouse} onChange={(event) => setToWarehouse(event.target.value)}>{warehouses.map((warehouse) => <option key={warehouse}>{warehouse}</option>)}</Select></label>
//             <label className="form-field"><span>InTransit DocNum</span><Input value={inTransitDocumentNumber} onChange={(event) => setInTransitDocumentNumber(event.target.value)} maxLength={100} /></label>
//             <label className="form-field"><span>Document no.</span><Input value={serialNumber || "Generated on save"} readOnly /></label>
//             <label className="form-field"><span>Posting date</span><Input type="date" value={postingDate} onChange={(event) => setPostingDate(event.target.value)} required /></label>
//             <label className="form-field"><span>Document date</span><Input type="date" value={documentDate} onChange={(event) => setDocumentDate(event.target.value)} required /></label>
//           </div>
//         </section>

//         <section className="grpo-section">
//           <div className="grpo-item-entry stock-transfer-item-entry">
//             <label className="form-field"><span>Choose item</span><Select value={itemCode} onChange={(event) => setItemCode(event.target.value)}><option value="">Item</option>{products.map((product) => <option key={product.code} value={product.code}>{product.code} · {product.name}</option>)}</Select></label>
//             <label className="form-field"><span>Find item</span><Input list="stock-transfer-items" value={itemQuery} onChange={(event) => setItemQuery(event.target.value)} placeholder="Search item code or name" /><datalist id="stock-transfer-items">{matchingProducts.map((product) => <option key={product.code} value={product.code}>{product.name}</option>)}</datalist></label>
//             <label className="form-field"><span>Quantity</span><Input type="number" min="0.01" max="1000000" step="0.01" value={quantity} onChange={(event) => setQuantity(event.target.value)} /></label>
//             <Button type="button" onClick={addItem}><Icon name="plus" size={15} /> Add item</Button>
//             <div className="grpo-total-row stock-transfer-quantity"><span>Total qty</span><strong>{totalQuantity}</strong></div>
//           </div>
//           <div className="grpo-table-scroll">
//             <table className="grpo-table stock-transfer-table">
//               <thead><tr><th>Delete</th><th>Line ID</th><th>Item code</th><th>Item name</th><th>Quantity</th></tr></thead>
//               <tbody>
//                 {rows.map((row) => (
//                   <tr key={row.lineId}>
//                     <td><Button variant="plain" aria-label={`Delete transfer item ${row.itemName}`} onClick={() => setRows((current) => current.filter((item) => item.lineId !== row.lineId))}><Icon name="close" size={15} /></Button></td>
//                     <td>{row.lineId}</td>
//                     <td>{row.itemCode}</td>
//                     <td>{row.itemName}</td>
//                     <td><Input type="number" min="0.01" max="1000000" step="0.01" value={row.quantity} onChange={(event) => setRows((current) => current.map((item) => item.lineId === row.lineId ? { ...item, quantity: Number(event.target.value) || 0 } : item))} /></td>
//                   </tr>
//                 ))}
//                 {!rows.length && <tr><td colSpan={5} className="grpo-empty-row">Add items to transfer between warehouses.</td></tr>}
//               </tbody>
//             </table>
//           </div>
//         </section>

//         <div className="stock-transfer-transport">
//           <label className="form-field"><span>Remarks</span><textarea value={remarks} onChange={(event) => setRemarks(event.target.value)} rows={3} maxLength={500} /></label>
//           <label className="form-field"><span>Mode of transport</span><Select value={modeOfTransport} onChange={(event) => setModeOfTransport(event.target.value)}><option value="">Select mode</option><option>Road</option><option>Rail</option><option>Air</option><option>Courier</option><option>Own vehicle</option></Select></label>
//           <label className="form-field"><span>Mobile no.</span><Input value={mobileNumber} onChange={(event) => setMobileNumber(event.target.value)} maxLength={30} /></label>
//           <label className="form-field"><span>License no.</span><Input value={licenseNumber} onChange={(event) => setLicenseNumber(event.target.value)} maxLength={50} /></label>
//           <label className="form-field"><span>Vehicle no.</span><Input value={vehicleNumber} onChange={(event) => setVehicleNumber(event.target.value)} maxLength={30} /></label>
//           <label className="form-field"><span>Driver name</span><Input value={driverName} onChange={(event) => setDriverName(event.target.value)} maxLength={100} /></label>
//         </div>

//         <div className="grpo-actions stock-transfer-actions">
//           <label className="form-field"><span>Search stock transfer</span><Input value={searchNumber} onChange={(event) => setSearchNumber(event.target.value)} placeholder="ST-20261013-001" /></label>
//           <Button type="button" variant="secondary" onClick={searchTransfer}><Icon name="search" size={15} /> Search</Button>
//           <Button type="button" variant="secondary" onClick={() => window.print()}><Icon name="receipt" size={15} /> Print</Button>
//         </div>
//         <div className="modal-actions">
//           <Button variant="secondary" onClick={onCancel}>Cancel</Button>
//           <Button type="submit" disabled={saving}><Icon name="check" size={16} /> {saving ? "Saving..." : "Add Stock Transfer"}</Button>
//         </div>
//       </FormTabs>
//     </form>
//   );
// }

"use client";

import { Button } from "@/components/ui/button";
import { Input, Select } from "@/components/ui/fields";
import { Icon } from "@/components/ui/icon";
import { FormTabs } from "@/components/ui/form-tabs";
import { useToast } from "@/hooks/use-toast";
import { useEffect, useMemo, useState, useRef, type FormEvent } from "react";
import {
  searchStockSupplierByName,
  searchStockSupplierByCode,
  fillStockWarehouse,
  fillModeOfTransport,
  searchItem,
  fillItemDetails,
  type StockSupplier,
  type StockWarehouse,
  type ModeOfTransport,
  type StockItem,
} from "@/services/stock-supplier";
import type {
  BusinessTransaction,
  CreateBusinessTransactionInput,
  StockTransferDetails,
  StockTransferRow,
} from "@/types/pos";


import {
  GetSeries,
  GetSeries1,
  type GetSeriestype,
  type GetSeriestype1,
  type StockTransferGridItem
} from "@/services/stock-supplier";
type SerialItemRow = {
  itemCode: string;
  itemName: string;
  warehouse: string;
  quantity: number;
};

type SerialNumberRow = {
  serialNo: string;
  quantity: number;
  warehouse: string;
  agingDays: number;
};
type StockTransferFormProps = {
  currentDate: string;
  existingTransfers: BusinessTransaction[];
  onCancel: () => void;
  onFindTransfer: (record: BusinessTransaction) => void;
  onSave: (input: CreateBusinessTransactionInput) => Promise<void>;
};



const products = [
  { code: "Item", name: "Item" },
  { code: "BarCode", name: "BarCode" },

];

export function StockTransferForm({
  currentDate,
  existingTransfers,
  onCancel,
  onFindTransfer,
  onSave,
}: StockTransferFormProps) {
  const { notify } = useToast();
  const [supplierCode, setSupplierCode] = useState("");
  const [name, setName] = useState("");
  const [fromWarehouse, setFromWarehouse] = useState<string>("TCR1-EGD");
  const [toWarehouse, setToWarehouse] = useState<string>("TCR1-JMJ");
  const [postingDate, setPostingDate] = useState(currentDate);
  const [documentDate, setDocumentDate] = useState(currentDate);
  const [serialNumber, setSerialNumber] = useState("");
  const [inTransitDocumentNumber, setInTransitDocumentNumber] = useState("");
  const [itemCode, setItemCode] = useState("");
  const [type, setType] = useState("Item");
  const [itemQuery, setItemQuery] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [rows, setRows] = useState<StockTransferRow[]>([]);
  const [modeOfTransport, setModeOfTransport] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [licenseNumber, setLicenseNumber] = useState("");
  const [vehicleNumber, setVehicleNumber] = useState("");
  const [driverName, setDriverName] = useState("");
  const [remarks, setRemarks] = useState("");
  const [searchNumber, setSearchNumber] = useState("");
  const [saving, setSaving] = useState(false);
  const [supplierSuggestions, setSupplierSuggestions] =
    useState<StockSupplier[]>([]);


  const [itemSuggestions, setItemSuggestions] = useState<StockItem[]>([]);
  const [itemDropdownOpen, setItemDropdownOpen] = useState(false);
  const [itemSearchLoading, setItemSearchLoading] = useState(false);
  const [itemDetailsLoading, setItemDetailsLoading] = useState(false);
  const [supplierLoading, setSupplierLoading] = useState(false);

  const [supplierDropdownOpen, setSupplierDropdownOpen] =
    useState(false);

  const [supplierSearchType, setSupplierSearchType] =
    useState<"code" | "name">("name");

  const [warehouses, setWarehouses] = useState<StockWarehouse[]>([]);
  const [warehouseLoading, setWarehouseLoading] = useState(false);
  const [modeOfTransportoptions, setModeOfTransportoptions] = useState<ModeOfTransport[]>([]);
  const [modeOfTransportLoading, setModeOfTransportLoading] = useState(false);


  const [serialPopupOpen, setSerialPopupOpen] = useState(false);

  const [serialItemData, setSerialItemData] =
    useState<GetSeriestype[]>([]);

  const [serialNumberData, setSerialNumberData] =
    useState<GetSeriestype1[]>([]);

  const [selectedSerialItem, setSelectedSerialItem] =
    useState<GetSeriestype | null>(null);

  const [selectedSerialNumbers, setSelectedSerialNumbers] =
    useState<string[]>([]);

  const [serialFind, setSerialFind] = useState("");
  const [serialNumberSearch, setSerialNumberSearch] = useState("");

  const [requiredQuantity, setRequiredQuantity] = useState("0");

  const [serialGridLoading, setSerialGridLoading] = useState(false);
  const [serialDetailsLoading, setSerialDetailsLoading] = useState(false);



  const serialRequestId = useRef(0);


  const [serialLoadType, setSerialLoadType] = useState("Load");
  const matchingProducts = useMemo(() => {
    const query = itemQuery.trim().toLowerCase();
    return products.filter((product) =>
      !query || [product.code, product.name].some((value) => value.toLowerCase().includes(query)),
    );
  }, [itemQuery]);
  const totalQuantity = rows.reduce((sum, row) => sum + row.quantity, 0);


  useEffect(() => {
    let cancelled = false;

    async function loadItems() {
      const searchText = itemQuery.trim();

      if (searchText.length < 2 || !type || !fromWarehouse) {
        setItemSuggestions([]);
        setItemDropdownOpen(false);
        return;
      }

      try {
        setItemSearchLoading(true);

        const result = await searchItem(
          searchText,
          type,
          fromWarehouse
        );

        if (!cancelled) {
          setItemSuggestions(result);
          setItemDropdownOpen(result.length > 0);
        }
      } catch (error) {
        if (!cancelled) {
          console.error("Item search error:", error);
          setItemSuggestions([]);
          setItemDropdownOpen(false);
        }
      } finally {
        if (!cancelled) {
          setItemSearchLoading(false);
        }
      }
    }

    const timer = setTimeout(() => {
      loadItems();
    }, 300);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [itemQuery, type, fromWarehouse]);
  useEffect(() => {
    async function loadWarehouses() {
      try {
        setWarehouseLoading(true);

        const userId = "1"; // Replace with your logged-in user ID

        const result = await fillStockWarehouse(userId);

        setWarehouses(result);

        // Set default warehouse values
        if (result.length > 0) {
          setFromWarehouse(result[0].whsCode);

          if (result.length > 1) {
            setToWarehouse(result[1].whsCode);
          }
        }
      } catch (error) {
        console.error("Warehouse loading error:", error);
        notify("Unable to load warehouses.");
      } finally {
        setWarehouseLoading(false);
      }
    }

    loadWarehouses();
  }, []);
  useEffect(() => {
    async function loadModeOfTransport() {
      try {
        setWarehouseLoading(true);

        const result = await fillModeOfTransport();

        setModeOfTransportoptions(result);

        // Set default warehouse values
        if (result.length > 0) {
          setModeOfTransport(result[0].mode);

        }
      } catch (error) {
        console.error("Warehouse loading error:", error);
        notify("Unable to load warehouses.");
      } finally {
        setWarehouseLoading(false);
      }
    }

    loadModeOfTransport();
  }, []);


  async function createSerial() {

    if (rows.length === 0) {
      notify("Please add at least one item.");
      return;
    }

    if (!fromWarehouse || !toWarehouse) {
      notify("Please select From Whs and To Whs.");
      return;
    }

    try {

      setSerialGridLoading(true);

      setSerialPopupOpen(false);

      setSerialItemData([]);
      setSerialNumberData([]);

      setSelectedSerialItem(null);
      setSelectedSerialNumbers([]);

      setSerialFind("");
      setSerialNumberSearch("");

      const grid: StockTransferGridItem[] = rows.map(
        (row, index) => ({
          LineId: 0,
          BaseEntry:"",
          ItemCode: row.itemCode,
          Quantity: Number(row.quantity),
          WhsCode: fromWarehouse,
          BaseLine:  ''
        })
      );

      // const grid: StockTransferGridItem[] = rows.map(
      //   (row, index) => ({
      //     LineId: index,
      //     BaseEntry: String(row.baseEntry ?? ""),
      //     ItemCode: row.itemCode,
      //     Quantity: Number(row.quantity),
      //     WhsCode: fromWarehouse,
      //     BaseLine: String(row.baseLine ?? index)
      //   })
      // );

      const baseEntry = grid[0]?.BaseEntry ?? "";

      // First API call
      const result = await GetSeries(
        inTransitDocumentNumber,
        supplierCode,
        toWarehouse,
        fromWarehouse,
        "1",
        baseEntry,
        grid
      );

      const items = result || [];

      if (items.length === 0) {
        notify("No serial item details found.");
        return;
      }

      setSerialItemData(items);

      // Open popup
      setSerialPopupOpen(true);

      // Automatically select first row
      const firstItem = items[0];

      setSelectedSerialItem(firstItem);

      setRequiredQuantity(
        String(firstItem.Quantity || "0")
      );

      // Automatically call second API for first row
      await loadSerialDetails(firstItem);

    } catch (error) {

      console.error("GetSeries error:", error);

      notify("Unable to load serial item details.");

    } finally {

      setSerialGridLoading(false);
    }
  }

  async function loadSerialDetails(item: GetSeriestype) {

    const requestId = ++serialRequestId.current;

    try {
      setSerialDetailsLoading(true);

      setSerialNumberData([]);
      setSelectedSerialNumbers([]);

      const result = await GetSeries1(
        item.ItemCode,
        String(item.LineNo),
        item.WhsCode,
        String(item.BinEntry ?? "0"),
        String(item.BaseLineNo),
        String(item.DSDocEntry),
        "67"
      );

      // Ignore an older API response if another row was selected.
      if (requestId !== serialRequestId.current) {
        return;
      }

      setSerialNumberData(result || []);

    } catch (error) {

      if (requestId === serialRequestId.current) {
        console.error("Serial details error:", error);
        notify("Unable to load serial details.");
      }

    } finally {

      if (requestId === serialRequestId.current) {
        setSerialDetailsLoading(false);
      }
    }
  }
  const filteredSerialItems = useMemo(() => {

    const search = serialFind.trim().toLowerCase();

    return serialItemData.filter((item) =>
      [
        item.ItemCode,
        item.ItemName,
        item.WhsCode,
      ].some((value) =>
        String(value ?? "").toLowerCase().includes(search)
      )
    );

  }, [serialFind, serialItemData]);


  const currentSerialNumbers = useMemo(() => {

    const search = serialNumberSearch.trim().toLowerCase();

    return serialNumberData.filter((item) =>
      [
        item.DistNumber,
        item.ItemCode,
        item.WhsCode,
        item.SysNumber,
      ].some((value) =>
        String(value ?? "").toLowerCase().includes(search)
      )
    );

  }, [serialNumberData, serialNumberSearch]);







  const allocatedQuantity = serialNumberData
    .filter((item) =>
      selectedSerialNumbers.includes(item.DistNumber)
    )
    .reduce(
      (sum, item) => sum + (Number(item.Quantity) || 0),
      0
    );


  const balanceQuantity = Math.max(
    0,
    Number(requiredQuantity || 0) - allocatedQuantity
  );



  function handleSelectSupplier(supplier: StockSupplier) {
    setSupplierCode(supplier.supplierCode);
    setName(supplier.supplierName);

    setSupplierSuggestions([]);
    setSupplierDropdownOpen(false);
  }

  async function handleSupplierSearch(
    value: string,
    searchType: "code" | "name"
  ) {
    const searchValue = value.trim();

    if (searchValue.length < 2) {
      setSupplierSuggestions([]);
      setSupplierDropdownOpen(false);
      return;
    }

    try {
      setSupplierLoading(true);
      setSupplierSearchType(searchType);

      let result: StockSupplier[];

      if (searchType === "code") {
        result = await searchStockSupplierByCode(
          searchValue,
          ""
        );
      } else {
        result = await searchStockSupplierByName(
          "",
          searchValue
        );
      }

      setSupplierSuggestions(result);
      setSupplierDropdownOpen(result.length > 0);
    } catch (error) {
      console.error("Supplier search error:", error);

      setSupplierSuggestions([]);
      setSupplierDropdownOpen(false);

      notify("Unable to search suppliers.");
    } finally {
      setSupplierLoading(false);
    }
  }


  async function handleSelectItem(item: StockItem) {
    if (!fromWarehouse || !toWarehouse) {
      notify("Please select From Whs and To Whs.");
      return;
    }

    if (fromWarehouse === toWarehouse) {
      notify("Choose different source and destination warehouses.");
      return;
    }

    try {
      setItemDetailsLoading(true);

      setItemCode(item.code);
      setItemQuery(item.desc);
      setItemDropdownOpen(false);
      setItemSuggestions([]);

      const userId = "1"; // Replace with logged-in user ID

      const result = await fillItemDetails(
        item.code,
        type,
        fromWarehouse,
        toWarehouse,
        userId
      );

      if (!result || result.length === 0) {
        notify("No item details found.");
        return;
      }

      const newRows: StockTransferRow[] = result.map(
        (detail, index) => ({
          lineId: Date.now() + index,
          itemCode: detail.Product,
          itemName: detail.Description,
          inStock: Number(detail.InStock) || 0,
          quantity: Number(detail.Quantity) || 0,
        })
      );

      setRows((current) => [
        ...current,
        ...newRows,
      ]);

      notify("Item details loaded successfully.");
    } catch (error) {
      console.error("Item details error:", error);
      notify("Unable to load item details.");
    } finally {
      setItemDetailsLoading(false);
    }
  }

  function searchTransfer() {
    const query = searchNumber.trim().toLowerCase();
    if (!query) {
      notify("Enter a stock transfer number to search.");
      return;
    }
    const record = existingTransfers.find((item) =>
      item.id.toLowerCase() === query ||
      item.stockTransfer?.serialNumber.toLowerCase() === query ||
      item.reference.toLowerCase() === query,
    );
    if (!record) {
      notify("No stock transfer found with that number.");
      return;
    }
    onFindTransfer(record);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (fromWarehouse === toWarehouse) {
      notify("Choose different source and destination warehouses.");
      return;
    }
    if (!rows.length || rows.some((row) =>
      !row.itemCode.trim() || !row.itemName.trim() ||
      !Number.isFinite(row.quantity) || row.quantity <= 0,
    )) {
      notify("Add at least one item and check each transfer quantity.");
      return;
    }
    if (!postingDate || !documentDate) {
      notify("Choose valid posting and document dates.");
      return;
    }

    const stockTransfer: StockTransferDetails = {
      supplierCode: supplierCode.trim(),
      name: name.trim(),
      fromWarehouse,
      toWarehouse,
      inTransitDocumentNumber: inTransitDocumentNumber.trim(),
      postingDate,
      documentDate,
      serialNumber: serialNumber.trim(),
      rows,
      modeOfTransport,
      mobileNumber: mobileNumber.trim(),
      licenseNumber: licenseNumber.trim(),
      vehicleNumber: vehicleNumber.trim(),
      driverName: driverName.trim(),
      remarks: remarks.trim(),
    };

    setSaving(true);
    try {
      await onSave({
        party: name.trim() || `${fromWarehouse} → ${toWarehouse}`,
        amount: totalQuantity,
        date: postingDate,
        reference: inTransitDocumentNumber.trim() || serialNumber.trim() || "Stock Transfer",
        details: `${rows.length} item${rows.length === 1 ? "" : "s"} · ${totalQuantity} units`,
        stockTransfer,
      });
    } finally {
      setSaving(false);
    }
  }

  return (
    <form noValidate className="grpo-form stock-transfer-form" onSubmit={submit}>
      <FormTabs>
        <section className="grpo-section">
          <h3>Transfer and document details</h3>
          <div className="stock-transfer-fields">
            <div className="stock-transfer-supplier">

              {/* Supplier Code */}
              <div className="form-field supplier-search-field">
                <label htmlFor="supplier-code">
                  Supplier code
                </label>

                <Input
                  id="supplier-code"
                  value={supplierCode}
                  onChange={(event) => {
                    const value = event.target.value;

                    setSupplierCode(value);
                    setName("");

                    setSupplierSearchType("code");

                    handleSupplierSearch(value, "code");
                  }}
                  onFocus={() => {
                    if (supplierSuggestions.length > 0) {
                      setSupplierDropdownOpen(true);
                    }
                  }}
                  maxLength={50}
                  placeholder="Search supplier code"
                />

                {supplierSearchType === "code" &&
                  supplierDropdownOpen &&
                  supplierSuggestions.length > 0 && (
                    <div className="supplier-suggestion-list">

                      {supplierSuggestions.map((supplier) => (
                        <button
                          key={supplier.supplierCode}
                          type="button"
                          className="supplier-suggestion-item"
                          onClick={() =>
                            handleSelectSupplier(supplier)
                          }
                        >
                          <strong>{supplier.supplierCode}</strong>

                          <span>{supplier.supplierName}</span>
                        </button>
                      ))}

                    </div>
                  )}
              </div>

              {/* Supplier Name */}
              <div className="form-field supplier-search-field">
                <label htmlFor="supplier-name">
                  Supplier name
                </label>

                <Input
                  id="supplier-name"
                  value={name}
                  onChange={(event) => {
                    const value = event.target.value;

                    setName(value);
                    setSupplierCode("");

                    setSupplierSearchType("name");

                    handleSupplierSearch(value, "name");
                  }}
                  onFocus={() => {
                    if (supplierSuggestions.length > 0) {
                      setSupplierDropdownOpen(true);
                    }
                  }}
                  maxLength={100}
                  placeholder="Search supplier name"
                />

                {supplierSearchType === "name" &&
                  supplierDropdownOpen &&
                  supplierSuggestions.length > 0 && (
                    <div className="supplier-suggestion-list">

                      {supplierSuggestions.map((supplier) => (
                        <button
                          key={supplier.supplierCode}
                          type="button"
                          className="supplier-suggestion-item"
                          onClick={() =>
                            handleSelectSupplier(supplier)
                          }
                        >
                          <strong>{supplier.supplierCode}</strong>

                          <span>{supplier.supplierName}</span>
                        </button>
                      ))}

                    </div>
                  )}
              </div>

              {supplierLoading && (
                <div className="supplier-loading">
                  Searching suppliers...
                </div>
              )}

            </div>
            <div className="stock-transfer-serial">
              <Button
                type="button"
                variant="secondary"
                onClick={createSerial}
              >
                Serial
              </Button>
            </div>
            <label className="form-field">
              <span>From Whs</span>

              <Select
                value={fromWarehouse}
                onChange={(event) => setFromWarehouse(event.target.value)}
                disabled={warehouseLoading}
              >
                <option value="">
                  {warehouseLoading ? "Loading..." : "Select Warehouse"}
                </option>

                {warehouses.map((warehouse) => (
                  <option
                    key={warehouse.whsCode}
                    value={warehouse.whsCode}
                  >
                    {warehouse.whsCode}
                  </option>
                ))}
              </Select>
            </label>
            <label className="form-field">
              <span>To Whs</span>

              <Select
                value={toWarehouse}
                onChange={(event) => setToWarehouse(event.target.value)}
                disabled={warehouseLoading}
              >
                <option value="">
                  {warehouseLoading ? "Loading..." : "Select Warehouse"}
                </option>

                {warehouses.map((warehouse) => (
                  <option
                    key={warehouse.whsCode}
                    value={warehouse.whsCode}
                  >
                    {warehouse.whsCode}
                  </option>
                ))}
              </Select>
            </label>
            <label className="form-field"><span>InTransit DocNum</span><Input value={inTransitDocumentNumber} onChange={(event) => setInTransitDocumentNumber(event.target.value)} maxLength={100} /></label>
            <label className="form-field"><span>Document no.</span><Input value={serialNumber || "Generated on save"} readOnly /></label>
            <label className="form-field"><span>Posting date</span><Input type="date" value={postingDate} onChange={(event) => setPostingDate(event.target.value)} required /></label>
            <label className="form-field"><span>Document date</span><Input type="date" value={documentDate} onChange={(event) => setDocumentDate(event.target.value)} required /></label>
          </div>
        </section>

        <section className="grpo-section">
          <div className="grpo-item-entry stock-transfer-item-entry">
            <label className="form-field">
              <span>Choose Type</span>

              <Select
                value={type}
                onChange={(event) => {
                  setType(event.target.value);

                  setItemQuery("");
                  setItemCode("");
                  setItemSuggestions([]);
                  setItemDropdownOpen(false);
                }}
              >
                <option value="Item">Item</option>
                <option value="BarCode">BarCode</option>
              </Select>
            </label>
            <div className="form-field supplier-search-field">
              <label htmlFor="stock-item-search">
                Find Item
              </label>

              <Input
                id="stock-item-search"
                value={itemQuery}
                onChange={(event) => {
                  setItemQuery(event.target.value);
                  setItemCode("");
                }}
                placeholder="Search item code or name"
                autoComplete="off"
              />

              {itemSearchLoading && (
                <div className="supplier-loading">
                  Searching items...
                </div>
              )}

              {itemDropdownOpen && itemSuggestions.length > 0 && (
                <div className="supplier-suggestion-list">
                  {itemSuggestions.map((item) => (
                    <button
                      key={item.code}
                      type="button"
                      className="supplier-suggestion-item"
                      onClick={() => handleSelectItem(item)}
                    >

                      <span>{item.desc}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {itemDetailsLoading && (
              <div className="supplier-loading">
                Loading item details...
              </div>
            )}
          </div>
          <div className="grpo-table-scroll">
            <table className="grpo-table stock-transfer-table">
              <thead>
                <tr>
                  <th>Delete</th>
                  <th>Line ID</th>
                  <th>Item code</th>
                  <th>Item name</th>
                  <th>In Stock</th>
                  <th>Quantity</th>
                </tr>
              </thead>

              <tbody>
                {rows.map((row) => (
                  <tr key={row.lineId}>
                    <td>
                      <Button
                        variant="plain"
                        onClick={() =>
                          setRows((current) =>
                            current.filter(
                              (item) => item.lineId !== row.lineId
                            )
                          )
                        }
                      >
                        <Icon name="close" size={15} />
                      </Button>
                    </td>

                    <td>{row.lineId}</td>
                    <td>{row.itemCode}</td>
                    <td>{row.itemName}</td>
                    <td>{row.inStock}</td>

                    <td>
                      <Input
                        type="number"
                        min="0.01"
                        value={row.quantity}
                        onChange={(event) =>
                          setRows((current) =>
                            current.map((item) =>
                              item.lineId === row.lineId
                                ? {
                                  ...item,
                                  quantity: Number(event.target.value) || 0,
                                }
                                : item
                            )
                          )
                        }
                      />
                    </td>
                  </tr>
                ))}

                {!rows.length && (
                  <tr>
                    <td colSpan={5} className="grpo-empty-row">
                      Search and select an item to load item details.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <div className="stock-transfer-transport">
          <label className="form-field"><span>Remarks</span><textarea value={remarks} onChange={(event) => setRemarks(event.target.value)} rows={3} maxLength={500} /></label>

          <label className="form-field">
            <span>Mode of transport</span>

            <Select
              value={modeOfTransport}
              onChange={(event) => setModeOfTransport(event.target.value)}
              disabled={modeOfTransportLoading}
            >
              <option value="">
                {modeOfTransportLoading ? "Loading..." : "Select Mode of Transport"}
              </option>

              {modeOfTransportoptions.map((mode) => (
                <option
                  key={mode.mode}
                  value={mode.mode}
                >
                  {mode.mode}
                </option>
              ))}
            </Select>
          </label>


          <label className="form-field"><span>Mobile no.</span><Input value={mobileNumber} onChange={(event) => setMobileNumber(event.target.value)} maxLength={30} /></label>
          <label className="form-field"><span>License no.</span><Input value={licenseNumber} onChange={(event) => setLicenseNumber(event.target.value)} maxLength={50} /></label>
          <label className="form-field"><span>Vehicle no.</span><Input value={vehicleNumber} onChange={(event) => setVehicleNumber(event.target.value)} maxLength={30} /></label>
          <label className="form-field"><span>Driver name</span><Input value={driverName} onChange={(event) => setDriverName(event.target.value)} maxLength={100} /></label>
        </div>

        <div className="grpo-actions stock-transfer-actions">
          <label className="form-field"><span>Search stock transfer</span><Input value={searchNumber} onChange={(event) => setSearchNumber(event.target.value)} placeholder="ST-20261013-001" /></label>
          <Button type="button" variant="secondary" onClick={searchTransfer}><Icon name="search" size={15} /> Search</Button>
          <Button type="button" variant="secondary" onClick={() => window.print()}><Icon name="receipt" size={15} /> Print</Button>
        </div>
        <div className="modal-actions">
          <Button variant="secondary" onClick={onCancel}>Cancel</Button>
          <Button type="submit" disabled={saving}><Icon name="check" size={16} /> {saving ? "Saving..." : "Add Stock Transfer"}</Button>
        </div>



        {/* SERIAL NO ALLOCATION DIALOG */}
        {serialPopupOpen && (
          <div
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 99999,
              background: "rgba(0,0,0,0.25)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: 12,
              fontFamily: "Arial, sans-serif",
            }}
          >
            <div
              style={{
                width: "90%",
                maxWidth: 950,
                height: "min(590px, 95vh)",
                background: "#FCEBD7",
                border: "3px solid #78B84D",
                display: "flex",
                flexDirection: "column",
                padding: 12,
                color: "#000",
                boxSizing: "border-box",
                overflow: "hidden",
              }}
            >
              {/* HEADER */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 12,
                }}
              >
                <span style={{ fontSize: 15 }}>
                  Serial No Allocation
                </span>

                <button
                  type="button"
                  onClick={() => setSerialPopupOpen(false)}
                  style={{
                    width: 26,
                    height: 26,
                    background: "#D94B4B",
                    color: "#fff",
                    border: 0,
                    fontWeight: "bold",
                    cursor: "pointer",
                  }}
                >
                  ×
                </button>
              </div>

              {/* FIND */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "70px 1fr",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: 12,
                }}
              >
                <label style={{ fontWeight: "bold" }}>
                  Find
                </label>

                <input
                  value={serialFind}
                  onChange={(e) => setSerialFind(e.target.value)}
                  placeholder=""
                  style={{
                    height: 32,
                    padding: "4px 8px",
                    border: "1px solid #aaa",
                    background: "#fff",
                    borderRadius: 0,
                    width: "100%",
                    boxSizing: "border-box",
                  }}
                />
              </div>

              {/* FIRST GRID */}
              <div
                style={{
                  height: 165,
                  minHeight: 130,
                  overflow: "auto",
                  background: "#aaa",
                  border: "1px solid #555",
                }}
              >
                <table
                  style={{
                    width: "100%",
                    borderCollapse: "collapse",
                    tableLayout: "fixed",
                    fontSize: 14,
                  }}
                >
                  <thead
                    style={{
                      position: "sticky",
                      top: 0,
                      background: "#eee",
                      zIndex: 1,
                    }}
                  >
                    <tr>
                      {[
                        "Item Code",
                        "Item Name",
                        "Warehouse",
                        "Quantity",
                      ].map((header) => (
                        <th
                          key={header}
                          style={{
                            padding: 5,
                            textAlign: "left",
                            fontWeight: 400,
                            border: "1px solid #999",
                          }}
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>

                  <tbody>
                    {filteredSerialItems.map((item) => {

                      const selected =
                        selectedSerialItem?.RowNo === item.RowNo;

                      return (
                        <tr
                          key={item.RowNo}
                          onClick={() => {

                            setSelectedSerialItem(item);

                            setRequiredQuantity(
                              String(item.Quantity || "0")
                            );

                            // Load second grid for clicked row
                            loadSerialDetails(item);
                          }}
                          style={{
                            background: selected ? "#0878D1" : "#fff",
                            color: selected ? "#fff" : "#000",
                            cursor: "pointer",
                          }}
                        >
                          <td style={{ padding: 5 }}>
                            {item.ItemCode}
                          </td>

                          <td style={{ padding: 5 }}>
                            {item.ItemName}
                          </td>

                          <td style={{ padding: 5 }}>
                            {item.WhsCode}
                          </td>

                          <td style={{ padding: 5, textAlign: "right" }}>
                            {Number(item.Quantity).toFixed(2)}
                          </td>
                        </tr>
                      );
                    })}

                    {filteredSerialItems.length === 0 && (
                      <tr>
                        <td
                          colSpan={4}
                          style={{ padding: 12, textAlign: "center" }}
                        >
                          No records found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* LOAD AND REQUIRED QUANTITY */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "130px minmax(100px, 1fr) 140px 130px",
                  gap: 10,
                  alignItems: "center",
                  margin: "10px 0",
                }}
              >
                <select
                  value={serialLoadType}
                  onChange={(e) => setSerialLoadType(e.target.value)}
                  style={{
                    height: 33,
                    background: "#fff",
                    border: "1px solid #aaa",
                    padding: 5,
                  }}
                >
                  <option value="Load">Load</option>
                  <option value="Available">Available</option>
                </select>

                <input
                  value={serialNumberSearch}
                  onChange={(e) => setSerialNumberSearch(e.target.value)}
                  placeholder="Search Serial No"
                  style={{
                    height: 33,
                    padding: 5,
                    border: "1px solid #aaa",
                    background: "#fff",
                    minWidth: 0,
                  }}
                />

                <label style={{ fontWeight: "bold", fontSize: 13 }}>
                  Required Quantity
                </label>

                <input
                  type="number"
                  min="0"
                  value={requiredQuantity}
                  onChange={(e) => setRequiredQuantity(e.target.value)}
                  style={{
                    height: 28,
                    width: "100%",
                    textAlign: "right",
                    border: "1px solid #aaa",
                    background: "#fff",
                    boxSizing: "border-box",
                  }}
                />
              </div>

              {/* SECOND GRID */}
              <div
                style={{
                  height: 165,
                  minHeight: 130,
                  overflow: "auto",
                  background: "#aaa",
                  border: "1px solid #555",
                }}
              >
                <table
                  style={{
                    width: "100%",
                    borderCollapse: "collapse",
                    tableLayout: "fixed",
                    fontSize: 14,
                  }}
                >
                  <thead
                    style={{
                      position: "sticky",
                      top: 0,
                      background: "#eee",
                      zIndex: 1,
                    }}
                  >
                    <tr>
                      {[
                        "Select",
                        "Serial No",
                        "Quantity",
                        "Warehouse",
                        "Aging Days",
                      ].map((header) => (
                        <th
                          key={header}
                          style={{
                            padding: 5,
                            textAlign: "left",
                            fontWeight: 400,
                            border: "1px solid #999",
                          }}
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>

                  <tbody>
                    {/* {currentSerialNumbers.map((item) => {
                      const checked =
                        selectedSerialNumbers.includes(item.serialNo);

                      return (
                        <tr
                          key={item.serialNo}
                          style={{
                            background: checked ? "#0878D1" : "#fff",
                            color: checked ? "#fff" : "#000",
                          }}
                        >
                          <td style={{ padding: 5, textAlign: "center" }}>
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => {
                                setSelectedSerialNumbers((current) =>
                                  checked
                                    ? current.filter(
                                      (serial) => serial !== item.serialNo
                                    )
                                    : [...current, item.serialNo]
                                );
                              }}
                            />
                          </td>

                          <td style={{ padding: 5 }}>
                            {item.serialNo}
                          </td>

                          <td style={{ padding: 5, textAlign: "right" }}>
                            {item.quantity.toFixed(2)}
                          </td>

                          <td style={{ padding: 5 }}>
                            {item.warehouse}
                          </td>

                          <td style={{ padding: 5 }}>
                            {item.agingDays}
                          </td>
                        </tr>
                      );
                    })} */}

                    {!selectedSerialItem && (
                      <tr>
                        <td colSpan={5} style={{ padding: 12, textAlign: "center" }}>
                          Select an item from the first grid.
                        </td>
                      </tr>
                    )}

                    {selectedSerialItem && currentSerialNumbers.length === 0 && (
                      <tr>
                        <td colSpan={5} style={{ padding: 12, textAlign: "center" }}>
                          No serial numbers found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* ALLOCATED AND BALANCE */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  marginTop: 6,
                }}
              >
                <div
                  style={{
                    width: 280,
                    display: "grid",
                    gridTemplateColumns: "100px 1fr",
                    gap: "5px 10px",
                    alignItems: "center",
                  }}
                >
                  <label style={{ fontWeight: "bold", fontSize: 13 }}>
                    Allocated
                  </label>

                  <input
                    readOnly
                    value={allocatedQuantity.toFixed(2)}
                    style={{
                      height: 25,
                      width: "100%",
                      textAlign: "right",
                      border: "1px solid #aaa",
                      background: "#fff",
                      boxSizing: "border-box",
                    }}
                  />

                  <label style={{ fontWeight: "bold", fontSize: 13 }}>
                    Balance
                  </label>

                  <input
                    readOnly
                    value={balanceQuantity.toFixed(2)}
                    style={{
                      height: 25,
                      width: "100%",
                      textAlign: "right",
                      border: "1px solid #aaa",
                      background: "#fff",
                      boxSizing: "border-box",
                    }}
                  />
                </div>
              </div>

              {/* FOOTER BUTTONS */}
              <div
                style={{
                  display: "flex",
                  gap: 10,
                  marginTop: 10,
                  paddingBottom: 2,
                }}
              >
                <Button
                  type="button"
                  onClick={() => {
                    if (!selectedSerialItem) {
                      notify("Please select an item.");
                      return;
                    }

                    if (selectedSerialNumbers.length === 0) {
                      notify("Please select at least one serial number.");
                      return;
                    }

                    if (balanceQuantity > 0) {
                      notify("Please allocate the required quantity.");
                      return;
                    }

                    notify(
                      `${selectedSerialNumbers.length} serial number(s) allocated successfully.`
                    );

                    setSerialPopupOpen(false);
                  }}
                  style={{
                    background: "#78B84D",
                    color: "#fff",
                    borderRadius: 25,
                    minWidth: 120,
                    fontWeight: "bold",
                  }}
                >
                  UPDATE
                </Button>

                <Button
                  type="button"
                  onClick={() => setSerialPopupOpen(false)}
                  style={{
                    background: "#78B84D",
                    color: "#fff",
                    borderRadius: 25,
                    minWidth: 120,
                    fontWeight: "bold",
                  }}
                >
                  CANCEL
                </Button>
              </div>
            </div>
          </div>
        )}


      </FormTabs>
    </form>
  );
}

