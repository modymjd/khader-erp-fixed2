/* Auto-generated */
import * as mod_0 from '../src/frontend/actions/MySalary';
import * as mod_1 from '../src/frontend/actions/MyAttendance';
import * as mod_2 from '../src/frontend/actions/MyAccountSecurity';
import * as mod_3 from '../src/frontend/actions/FrontendRegister';
import * as mod_4 from '../src/frontend/actions/FrontendPasswordResetRequest';
import * as mod_5 from '../src/frontend/actions/FrontendLogin';
import * as mod_6 from '../src/frontend/actions/EmployeePersonalDashboard';
import * as mod_7 from '../src/backend/actions/UserManagement';
import * as mod_8 from '../src/backend/actions/SupplierList';
import * as mod_9 from '../src/backend/actions/SupplierEdit';
import * as mod_10 from '../src/backend/actions/SupplierDetail';
import * as mod_11 from '../src/backend/actions/SupplierCreate';
import * as mod_12 from '../src/backend/actions/SecuritySettings';
import * as mod_13 from '../src/backend/actions/SalesReports';
import * as mod_14 from '../src/backend/actions/RevenueList';
import * as mod_15 from '../src/backend/actions/ReturnList';
import * as mod_16 from '../src/backend/actions/ReturnDetail';
import * as mod_17 from '../src/backend/actions/ReturnCreate';
import * as mod_18 from '../src/backend/actions/RawMaterialList';
import * as mod_19 from '../src/backend/actions/RawMaterialEdit';
import * as mod_20 from '../src/backend/actions/RawMaterialDetail';
import * as mod_21 from '../src/backend/actions/RawMaterialCreate';
import * as mod_22 from '../src/backend/actions/ProfitLossReport';
import * as mod_23 from '../src/backend/actions/ProductionOrderList';
import * as mod_24 from '../src/backend/actions/ProductionOrderEdit';
import * as mod_25 from '../src/backend/actions/ProductionOrderDetail';
import * as mod_26 from '../src/backend/actions/ProductionOrderCreate';
import * as mod_27 from '../src/backend/actions/PayrollReports';
import * as mod_28 from '../src/backend/actions/PayrollList';
import * as mod_29 from '../src/backend/actions/PayrollGenerate';
import * as mod_30 from '../src/backend/actions/PayrollDetail';
import * as mod_31 from '../src/backend/actions/OrderList';
import * as mod_32 from '../src/backend/actions/OrderEdit';
import * as mod_33 from '../src/backend/actions/OrderDetail';
import * as mod_34 from '../src/backend/actions/OrderCreate';
import * as mod_35 from '../src/backend/actions/Notifications';
import * as mod_36 from '../src/backend/actions/MaterialPurchaseList';
import * as mod_37 from '../src/backend/actions/MaterialPurchaseDetail';
import * as mod_38 from '../src/backend/actions/MaterialPurchaseCreate';
import * as mod_39 from '../src/backend/actions/ManualRevenueCreate';
import * as mod_40 from '../src/backend/actions/MainDashboard';
import * as mod_41 from '../src/backend/actions/InventoryReports';
import * as mod_42 from '../src/backend/actions/InventoryMovementLog';
import * as mod_43 from '../src/backend/actions/GeneralSettings';
import * as mod_44 from '../src/backend/actions/FinalProductList';
import * as mod_45 from '../src/backend/actions/FinalProductEdit';
import * as mod_46 from '../src/backend/actions/FinalProductDetail';
import * as mod_47 from '../src/backend/actions/FinalProductCreate';
import * as mod_48 from '../src/backend/actions/ExpenseList';
import * as mod_49 from '../src/backend/actions/ExpenseEdit';
import * as mod_50 from '../src/backend/actions/ExpenseCreate';
import * as mod_51 from '../src/backend/actions/ExpenseAnalytics';
import * as mod_52 from '../src/backend/actions/EmployeeList';
import * as mod_53 from '../src/backend/actions/EmployeeEdit';
import * as mod_54 from '../src/backend/actions/EmployeeDetail';
import * as mod_55 from '../src/backend/actions/EmployeeCreate';
import * as mod_56 from '../src/backend/actions/DamagedInventoryList';
import * as mod_57 from '../src/backend/actions/DamagedInventoryCreate';
import * as mod_58 from '../src/backend/actions/CustomerPaymentRegistration';
import * as mod_59 from '../src/backend/actions/CustomerList';
import * as mod_60 from '../src/backend/actions/CustomerEdit';
import * as mod_61 from '../src/backend/actions/CustomerDetail';
import * as mod_62 from '../src/backend/actions/CustomerCreate';
import * as mod_63 from '../src/backend/actions/BackupRestore';
import * as mod_64 from '../src/backend/actions/BackendRegister';
import * as mod_65 from '../src/backend/actions/BackendPasswordResetRequest';
import * as mod_66 from '../src/backend/actions/BackendLogin';
import * as mod_67 from '../src/backend/actions/AuditLogs';
import * as mod_68 from '../src/backend/actions/AttendanceRecords';
import * as mod_69 from '../src/backend/actions/AttendanceDashboard';
import * as mod_70 from '../src/backend/actions/AccessRequests';

export const registry: Record<string, any> = {
  'src.frontend.actions.MySalary': mod_0,
  'src.frontend.actions.MyAttendance': mod_1,
  'src.frontend.actions.MyAccountSecurity': mod_2,
  'src.frontend.actions.FrontendRegister': mod_3,
  'src.frontend.actions.FrontendPasswordResetRequest': mod_4,
  'src.frontend.actions.FrontendLogin': mod_5,
  'src.frontend.actions.EmployeePersonalDashboard': mod_6,
  'src.backend.actions.UserManagement': mod_7,
  'src.backend.actions.SupplierList': mod_8,
  'src.backend.actions.SupplierEdit': mod_9,
  'src.backend.actions.SupplierDetail': mod_10,
  'src.backend.actions.SupplierCreate': mod_11,
  'src.backend.actions.SecuritySettings': mod_12,
  'src.backend.actions.SalesReports': mod_13,
  'src.backend.actions.RevenueList': mod_14,
  'src.backend.actions.ReturnList': mod_15,
  'src.backend.actions.ReturnDetail': mod_16,
  'src.backend.actions.ReturnCreate': mod_17,
  'src.backend.actions.RawMaterialList': mod_18,
  'src.backend.actions.RawMaterialEdit': mod_19,
  'src.backend.actions.RawMaterialDetail': mod_20,
  'src.backend.actions.RawMaterialCreate': mod_21,
  'src.backend.actions.ProfitLossReport': mod_22,
  'src.backend.actions.ProductionOrderList': mod_23,
  'src.backend.actions.ProductionOrderEdit': mod_24,
  'src.backend.actions.ProductionOrderDetail': mod_25,
  'src.backend.actions.ProductionOrderCreate': mod_26,
  'src.backend.actions.PayrollReports': mod_27,
  'src.backend.actions.PayrollList': mod_28,
  'src.backend.actions.PayrollGenerate': mod_29,
  'src.backend.actions.PayrollDetail': mod_30,
  'src.backend.actions.OrderList': mod_31,
  'src.backend.actions.OrderEdit': mod_32,
  'src.backend.actions.OrderDetail': mod_33,
  'src.backend.actions.OrderCreate': mod_34,
  'src.backend.actions.Notifications': mod_35,
  'src.backend.actions.MaterialPurchaseList': mod_36,
  'src.backend.actions.MaterialPurchaseDetail': mod_37,
  'src.backend.actions.MaterialPurchaseCreate': mod_38,
  'src.backend.actions.ManualRevenueCreate': mod_39,
  'src.backend.actions.MainDashboard': mod_40,
  'src.backend.actions.InventoryReports': mod_41,
  'src.backend.actions.InventoryMovementLog': mod_42,
  'src.backend.actions.GeneralSettings': mod_43,
  'src.backend.actions.FinalProductList': mod_44,
  'src.backend.actions.FinalProductEdit': mod_45,
  'src.backend.actions.FinalProductDetail': mod_46,
  'src.backend.actions.FinalProductCreate': mod_47,
  'src.backend.actions.ExpenseList': mod_48,
  'src.backend.actions.ExpenseEdit': mod_49,
  'src.backend.actions.ExpenseCreate': mod_50,
  'src.backend.actions.ExpenseAnalytics': mod_51,
  'src.backend.actions.EmployeeList': mod_52,
  'src.backend.actions.EmployeeEdit': mod_53,
  'src.backend.actions.EmployeeDetail': mod_54,
  'src.backend.actions.EmployeeCreate': mod_55,
  'src.backend.actions.DamagedInventoryList': mod_56,
  'src.backend.actions.DamagedInventoryCreate': mod_57,
  'src.backend.actions.CustomerPaymentRegistration': mod_58,
  'src.backend.actions.CustomerList': mod_59,
  'src.backend.actions.CustomerEdit': mod_60,
  'src.backend.actions.CustomerDetail': mod_61,
  'src.backend.actions.CustomerCreate': mod_62,
  'src.backend.actions.BackupRestore': mod_63,
  'src.backend.actions.BackendRegister': mod_64,
  'src.backend.actions.BackendPasswordResetRequest': mod_65,
  'src.backend.actions.BackendLogin': mod_66,
  'src.backend.actions.AuditLogs': mod_67,
  'src.backend.actions.AttendanceRecords': mod_68,
  'src.backend.actions.AttendanceDashboard': mod_69,
  'src.backend.actions.AccessRequests': mod_70,
};
