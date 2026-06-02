'use client'

import React from 'react';
import type { ProductionStatus } from '@/backend/actions/ProductionOrderCreate';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Label } from "@/components/ui/label";
import { 
  Package, 
  Users, 
  ClipboardList, 
  CheckCircle2, 
  AlertTriangle, 
  Plus, 
  Trash2, 
  ArrowRightLeft,
  Calendar,
  Layers,
  Info
} from 'lucide-react';
import type { ProductionOrderCreateState, ProductionOrderCreateHandlers } from '@/backend/hooks/useProductionOrderCreate';

// ===== Constants =====
const PRODUCTION_STATUS_LABELS: Record<ProductionStatus, string> = {
  PLANNED: 'Planned',
  IN_PROGRESS: 'In Progress',
  COMPLETED: 'Completed',
  CANCELLED: 'Cancelled',
};

interface Props {
  state: ProductionOrderCreateState;
  handlers: ProductionOrderCreateHandlers;
}

export const ProductionOrderCreateView = ({ state, handlers }: Props) => {
  const {
    isLoading,
    isSubmitting,
    products,
    materials,
    formData,
    selectedProduct,
    materialsValidation,
    availableEmployees,
    assignedEmployees,
    isValid,
  } = state;

  const {
    handleFormChange,
    handleAddMaterialRow,
    handleUpdateMaterialRow,
    handleRemoveMaterialRow,
    handleAssignEmployee,
    handleUnassignEmployee,
    handleSubmit,
    handleCancel,
  } = handlers;

  if (isLoading) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          <p className="text-sm font-medium text-muted-foreground">Loading production resources...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-32 font-body">
      {/* 1. Page Header */}
      <section data-controller-name="Navigation and Title" className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-20">
        <div className="container mx-auto px-8 py-4">
          <nav className="mb-2 flex items-center gap-2 text-xs text-muted-foreground uppercase tracking-wider font-semibold">
            <span>Production Orders</span>
            <span className="text-border">/</span>
            <span className="text-primary">Create New Order</span>
          </nav>
          <div className="flex items-center justify-between">
            <h1 className="font-header text-2xl font-bold tracking-tight text-foreground">
              New Production Order
            </h1>
            <Badge variant="outline" className="bg-info/10 text-info border-info/20 px-3 py-1 font-semibold">
              <Info className="mr-1.5 h-3.5 w-3.5" />
              STATUS: {PRODUCTION_STATUS_LABELS['PLANNED']}
            </Badge>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-8 py-8 space-y-8">
        
        {/* 2. Module A: Production Configuration */}
        <section data-controller-name="General Configuration">
          <Card className="border-border bg-card shadow-sm">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2 text-lg font-header font-semibold">
                <Package className="h-5 w-5 text-primary" />
                General Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase text-muted-foreground">Target Product</Label>
                  <Select 
                    value={formData.finalproduct_id} 
                    onValueChange={(val) => handleFormChange('finalproduct_id', val)}
                  >
                    <SelectTrigger className="h-10 border-input bg-background focus:ring-primary">
                      <SelectValue placeholder="Select a final product" />
                    </SelectTrigger>
                    <SelectContent className="rounded-md">
                      {products.map(product => (
                        <SelectItem key={product.finalproduct_id} value={product.finalproduct_id} className="rounded-sm">
                          {product.finalproduct_code} - {product.finalproduct_name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase text-muted-foreground">Current Stock</Label>
                  <div className="h-10 flex items-center px-3 rounded-md bg-muted/30 border border-transparent font-medium">
                    {selectedProduct ? (
                      <span className="text-foreground">{selectedProduct.finalproduct_quantity.toLocaleString()} units</span>
                    ) : (
                      <span className="text-muted-foreground/50">—</span>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase text-muted-foreground">Planned Quantity</Label>
                  <Input 
                    type="number" 
                    min={0}
                    className="h-10 border-input bg-background focus:ring-primary"
                    placeholder="Enter units"
                    value={formData.production_plannedQuantity || ''} 
                    onChange={(e) => handleFormChange('production_plannedQuantity', Number(e.target.value))}
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase text-muted-foreground">Production Date</Label>
                  <div className="relative">
                    <Input 
                      type="date" 
                      className="h-10 border-input bg-background focus:ring-primary pl-3"
                      value={formData.production_date} 
                      onChange={(e) => handleFormChange('production_date', e.target.value)}
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* 3. Module B: Material Sufficiency Engine */}
        <section data-controller-name="Material Requirements">
          <Card className="border-border bg-card shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-4">
              <CardTitle className="flex items-center gap-2 text-lg font-header font-semibold">
                <Layers className="h-5 w-5 text-primary" />
                Raw Material Requirements & Validation
              </CardTitle>
              <Button 
                onClick={handleAddMaterialRow} 
                disabled={isSubmitting}
                size="sm"
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                <Plus className="mr-2 h-4 w-4" />
                Add Requirement
              </Button>
            </CardHeader>
            <CardContent className="space-y-6">
              {formData.production_materials.length > 0 && (
                <Alert 
                  variant={materialsValidation.allSufficient ? "default" : "destructive"}
                  className={materialsValidation.allSufficient ? "bg-success/10 text-success border-success/20" : "bg-destructive/10 text-destructive border-destructive/20"}
                >
                  {materialsValidation.allSufficient ? (
                    <CheckCircle2 className="h-4 w-4 text-success" />
                  ) : (
                    <AlertTriangle className="h-4 w-4 text-destructive" />
                  )}
                  <AlertTitle className="font-bold">Validation Status</AlertTitle>
                  <AlertDescription className="text-sm opacity-90">
                    {materialsValidation.allSufficient 
                      ? "All materials sufficient for planned quantity. Production can proceed." 
                      : "Warning: Insufficient materials for planned quantity. Order can be planned but cannot start execution."}
                  </AlertDescription>
                </Alert>
              )}

              {formData.production_materials.length > 0 ? (
                <div className="rounded-md border border-border overflow-hidden">
                  <Table>
                    <TableHeader className="bg-muted/50">
                      <TableRow className="hover:bg-transparent border-b border-border">
                        <TableHead className="text-xs font-bold uppercase py-3">Material</TableHead>
                        <TableHead className="text-xs font-bold uppercase py-3">Required Qty</TableHead>
                        <TableHead className="text-xs font-bold uppercase py-3">Unit</TableHead>
                        <TableHead className="text-xs font-bold uppercase py-3">Stock</TableHead>
                        <TableHead className="text-xs font-bold uppercase py-3">Balance</TableHead>
                        <TableHead className="text-xs font-bold uppercase py-3">Status</TableHead>
                        <TableHead className="text-xs font-bold uppercase py-3 text-right">Action</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {materialsValidation.rows.map((row, index) => (
                        <TableRow key={index} className="border-b border-border hover:bg-accent/50 transition-colors">
                          <TableCell className="w-[300px] py-3">
                            <Select 
                              value={row.rawmaterial_id} 
                              onValueChange={(val) => handleUpdateMaterialRow(index, 'rawmaterial_id', val)}
                            >
                              <SelectTrigger className="h-9 border-input bg-background focus:ring-primary">
                                <SelectValue placeholder="Select material" />
                              </SelectTrigger>
                              <SelectContent className="rounded-md">
                                {materials.map(mat => (
                                  <SelectItem key={mat.rawmaterial_id} value={mat.rawmaterial_id} className="rounded-sm">
                                    {mat.rawmaterial_code} - {mat.rawmaterial_name}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </TableCell>
                          <TableCell className="py-3">
                            <Input 
                              type="number"
                              min={0}
                              className="h-9 w-32 border-input bg-background"
                              value={row.material_plannedQuantity || ''}
                              onChange={(e) => handleUpdateMaterialRow(index, 'material_plannedQuantity', Number(e.target.value))}
                            />
                          </TableCell>
                          <TableCell className="py-3 text-muted-foreground font-medium">{row.unit || '-'}</TableCell>
                          <TableCell className="py-3 font-semibold text-foreground">{row.currentStock?.toLocaleString() || '0'}</TableCell>
                          <TableCell className={`py-3 font-semibold ${row.projected < 0 ? 'text-destructive' : 'text-success'}`}>
                            {row.projected?.toLocaleString() || '0'}
                          </TableCell>
                          <TableCell className="py-3">
                            {row.rawmaterial_id ? (
                              <Badge 
                                variant={row.isSufficient ? "default" : "destructive"}
                                className={row.isSufficient ? "bg-success text-success-foreground" : "bg-destructive text-destructive-foreground"}
                              >
                                {row.isSufficient ? 'Sufficient' : 'Low Stock'}
                              </Badge>
                            ) : '-'}
                          </TableCell>
                          <TableCell className="py-3 text-right">
                            <Button 
                              variant="ghost" 
                              size="icon"
                              onClick={() => handleRemoveMaterialRow(index)}
                              disabled={isSubmitting}
                              className="h-9 w-9 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                  <div className="bg-muted/20 px-4 py-3 border-t border-border flex justify-between items-center">
                    <span className="text-xs font-bold uppercase text-muted-foreground">Total Material Lines</span>
                    <span className="text-sm font-bold text-foreground">{formData.production_materials.length} Items</span>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-12 border-2 border-dashed border-border rounded-lg bg-muted/10">
                  <Layers className="h-10 w-10 text-muted-foreground/30 mb-3" />
                  <p className="text-sm text-muted-foreground">No materials added. Click "Add Requirement" to begin.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </section>

        {/* 4. Module C: Execution Setup */}
        <section data-controller-name="Operational Setup" className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Workforce Allocation */}
          <Card className="border-border bg-card shadow-sm flex flex-col h-full">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2 text-lg font-header font-semibold">
                <Users className="h-5 w-5 text-primary" />
                Employee Assignment
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-1">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-[400px]">
                {/* Available List */}
                <div className="flex flex-col border border-border rounded-md overflow-hidden bg-background/50">
                  <div className="bg-muted/40 px-3 py-2 border-b border-border flex items-center justify-between">
                    <span className="text-xs font-bold uppercase text-muted-foreground">Available Staff</span>
                    <Badge variant="secondary" className="text-[10px] h-4">{availableEmployees.length}</Badge>
                  </div>
                  <div className="flex-1 overflow-auto p-2 space-y-1">
                    {availableEmployees.length === 0 ? (
                      <div className="h-full flex items-center justify-center text-xs text-muted-foreground italic">
                        No available staff
                      </div>
                    ) : (
                      availableEmployees.map(emp => (
                        <div key={emp.employee_id} className="flex items-center justify-between p-2 rounded-sm hover:bg-accent group transition-colors">
                          <div className="flex flex-col min-w-0">
                            <span className="text-sm font-medium text-foreground truncate">{emp.employee_name}</span>
                            <span className="text-[10px] text-muted-foreground uppercase">{emp.employee_position}</span>
                          </div>
                          <Button 
                            variant="secondary" 
                            size="icon" 
                            className="h-7 w-7 opacity-0 group-hover:opacity-100 bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground"
                            onClick={() => handleAssignEmployee(emp.employee_id)}
                            disabled={isSubmitting}
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {/* Assigned List */}
                <div className="flex flex-col border border-border rounded-md overflow-hidden bg-background/50">
                  <div className="bg-primary/5 px-3 py-2 border-b border-border flex items-center justify-between">
                    <span className="text-xs font-bold uppercase text-primary">Assigned Team</span>
                    <Badge className="bg-primary text-primary-foreground text-[10px] h-4">{assignedEmployees.length}</Badge>
                  </div>
                  <div className="flex-1 overflow-auto p-2 space-y-1">
                    {assignedEmployees.length === 0 ? (
                      <div className="h-full flex items-center justify-center text-xs text-muted-foreground italic">
                        Assign employees from left
                      </div>
                    ) : (
                      assignedEmployees.map(emp => (
                        <div key={emp.employee_id} className="flex items-center justify-between p-2 rounded-sm bg-accent/30 group">
                          <div className="flex flex-col min-w-0">
                            <span className="text-sm font-medium text-foreground truncate">{emp.employee_name}</span>
                            <span className="text-[10px] text-muted-foreground uppercase tracking-tight">ID: {emp.employee_code}</span>
                          </div>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-7 w-7 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                            onClick={() => handleUnassignEmployee(emp.employee_id)}
                            disabled={isSubmitting}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Documentation */}
          <Card className="border-border bg-card shadow-sm flex flex-col h-full">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2 text-lg font-header font-semibold">
                <ClipboardList className="h-5 w-5 text-primary" />
                Additional Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 flex-1">
              <div className="space-y-2 h-full flex flex-col">
                <Label className="text-xs font-bold uppercase text-muted-foreground">Notes & Operational Instructions</Label>
                <Textarea 
                  className="flex-1 min-h-[200px] border-input bg-background focus:ring-primary resize-none p-4 leading-relaxed"
                  value={formData.production_notes || ''} 
                  onChange={(e) => handleFormChange('production_notes', e.target.value)}
                  placeholder="Input specific manufacturing parameters, safety requirements, or logistical notes for the floor team..."
                />
                <p className="text-[10px] text-muted-foreground">
                  * All notes will be printed on the production traveler document.
                </p>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>

      {/* 5. Sticky Action Bar */}
      <footer className="fixed bottom-0 left-0 right-0 z-30 border-t border-border bg-card/80 backdrop-blur-md">
        <div className="container mx-auto px-8 py-4 flex items-center justify-between">
          <Button 
            variant="secondary" 
            onClick={handleCancel} 
            disabled={isSubmitting}
            className="bg-secondary text-secondary-foreground hover:bg-secondary/80 font-semibold"
          >
            Cancel Order
          </Button>
          
          <div className="flex items-center gap-3">
            <Button 
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold px-8"
              onClick={handleSubmit} 
              disabled={!isValid || isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                  PROCESSING...
                </>
              ) : (
                'CREATE PRODUCTION ORDER'
              )}
            </Button>
          </div>
        </div>
      </footer>
    </div>
  );
};
