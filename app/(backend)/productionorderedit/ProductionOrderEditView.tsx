'use client'

import React from 'react'
import {
  ChevronRight,
  Save,
  XCircle,
  Plus,
  Trash2,
  AlertCircle,
  Package,
  Users,
  ClipboardList,
  Factory
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogTrigger } from '@/components/ui/dialog'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Label } from '@/components/ui/label'
import EditableImg from '@/@base/EditableImg'
import type { ProductionOrderEditState, ProductionOrderEditHandlers } from '@/backend/hooks/useProductionOrderEdit'

interface Props {
  state: ProductionOrderEditState
  handlers: ProductionOrderEditHandlers
}

export const ProductionOrderEditView = ({ state, handlers }: Props) => {
  if (state.isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="flex flex-col items-center gap-4 text-muted-foreground animate-pulse">
          <Factory className="w-12 h-12" />
          <span className="font-body text-sm tracking-widest uppercase">Loading production order...</span>
        </div>
      </div>
    )
  }

  if (!state.orderData) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <Alert variant="destructive" className="max-w-md">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>Production order data could not be loaded.</AlertDescription>
        </Alert>
      </div>
    )
  }

  const statusColorMap: Record<string, string> = {
    PLANNED: 'bg-warning text-warning-foreground hover:bg-warning/90',
    IN_PROGRESS: 'bg-info text-info-foreground hover:bg-info/90',
    COMPLETED: 'bg-success text-success-foreground hover:bg-success/90',
    CANCELLED: 'bg-destructive text-destructive-foreground hover:bg-destructive/90',
  }

  return (
    <div className="min-h-screen bg-background font-body">
      {/* 1. Global Sticky Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border bg-card/80 backdrop-blur-md">
        <div className="container mx-auto px-8 py-4 flex items-center justify-between">
          <div className="flex flex-col gap-1">
            <nav className="flex items-center text-xs font-medium text-muted-foreground uppercase tracking-wider">
              <span>Production</span>
              <ChevronRight className="w-3 h-3 mx-1" />
              <span>Orders</span>
              <ChevronRight className="w-3 h-3 mx-1" />
              <span className="text-foreground">Edit</span>
            </nav>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-header font-bold tracking-tight text-foreground">
                {state.orderData.production_code}
              </h1>
              <Badge className={`${statusColorMap[state.orderData.status]} border-none rounded-sm px-2 py-0.5 text-[10px] font-bold uppercase`}>
                {state.STATUS_LABELS[state.orderData.status]}
              </Badge>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button 
              variant="secondary" 
              size="sm"
              onClick={handlers.onDiscard} 
              disabled={state.isSaving}
              className="font-semibold"
            >
              <XCircle className="w-4 h-4 mr-2" />
              Discard Changes
            </Button>
            <Button 
              variant="default" 
              size="sm"
              onClick={handlers.handleSave} 
              disabled={state.isLocked || state.isSaving}
              className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold shadow-lg shadow-primary/20"
            >
              <Save className="w-4 h-4 mr-2" />
              Save Order Updates
            </Button>
          </div>
        </div>
      </header>

      {/* 2. Conditional Notice Area */}
      {state.isLocked && (
        <section data-controller-name="Status Alert" className="w-full bg-destructive/10 border-b border-destructive/20">
          <div className="container mx-auto px-8 py-3">
            <Alert variant="destructive" className="bg-transparent border-none p-0">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle className="text-sm font-bold uppercase tracking-wide">Status Lock Notice</AlertTitle>
              <AlertDescription className="text-xs opacity-90">
                This order is finalized (COMPLETED/CANCELLED). Editing is strictly disabled for data integrity.
              </AlertDescription>
            </Alert>
          </div>
        </section>
      )}

      {/* 3. Main Content Area */}
      <main className="container mx-auto px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column (Primary Info & Metrics) */}
          <div className="lg:col-span-7 space-y-8">
            <section data-controller-name="Order Details Form">
              <Card className="border-border/50 shadow-sm overflow-hidden bg-card">
                <CardHeader className="border-b border-border/50 py-4 px-6 bg-muted/30">
                  <div className="flex items-center gap-2">
                    <ClipboardList className="w-5 h-5 text-primary" />
                    <CardTitle className="text-lg font-header font-semibold">Production Order Details</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2 col-span-2">
                      <Label className="text-xs font-bold uppercase text-muted-foreground tracking-widest">Final Product</Label>
                      <Select
                        value={state.formData.product_id}
                        onValueChange={(val) => handlers.handleFieldChange('product_id', val)}
                        disabled={state.isLocked || state.isStarted}
                      >
                        <SelectTrigger className="h-10 bg-muted/20 border-border">
                          <SelectValue placeholder="Select final product" />
                        </SelectTrigger>
                        <SelectContent className="rounded-md">
                          {state.products.map(p => (
                            <SelectItem key={p.product_id} value={p.product_id} className="rounded-md">
                              {p.product_code} — {p.product_name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-xs font-bold uppercase text-muted-foreground tracking-widest">Planned Quantity</Label>
                      <Input
                        type="number"
                        className="h-10 px-3 bg-muted/20 border-border"
                        value={state.formData.planned_quantity}
                        onChange={e => handlers.handleFieldChange('planned_quantity', Number(e.target.value))}
                        disabled={state.isLocked}
                        min={0}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-xs font-bold uppercase text-muted-foreground tracking-widest">Production Start Date</Label>
                      <Input
                        type="date"
                        className="h-10 px-3 bg-muted/20 border-border"
                        value={state.formData.production_date}
                        onChange={e => handlers.handleFieldChange('production_date', e.target.value)}
                        disabled={state.isLocked}
                      />
                    </div>

                    <div className="space-y-2 col-span-2">
                      <Label className="text-xs font-bold uppercase text-muted-foreground tracking-widest">Expected Completion Date</Label>
                      <Input
                        type="date"
                        className="h-10 px-3 bg-muted/20 border-border"
                        value={state.formData.completion_date}
                        onChange={e => handlers.handleFieldChange('completion_date', e.target.value)}
                        disabled={state.isLocked}
                      />
                    </div>

                    <div className="space-y-2 col-span-2">
                      <Label className="text-xs font-bold uppercase text-muted-foreground tracking-widest">Notes / Specifications</Label>
                      <Textarea
                        className="min-h-[100px] px-3 py-2 bg-muted/20 border-border resize-none"
                        value={state.formData.notes}
                        onChange={e => handlers.handleFieldChange('notes', e.target.value)}
                        disabled={state.isLocked}
                        placeholder="Enter technical specs or quality notes..."
                      />
                    </div>
                  </form>
                </CardContent>
              </Card>
            </section>

            <section data-controller-name="Output Metrics">
              <Card className="border-border/50 bg-card overflow-hidden">
                <CardHeader className="border-b border-border/50 py-4 px-6 bg-muted/30">
                  <div className="flex items-center gap-2">
                    <Factory className="w-5 h-5 text-success" />
                    <CardTitle className="text-lg font-header font-semibold">Real-time Output Metrics</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="grid grid-cols-2 divide-x divide-border">
                    <div className="p-8 text-center flex flex-col items-center justify-center space-y-2">
                      <span className="text-xs font-bold uppercase text-muted-foreground tracking-widest">Total Produced</span>
                      <strong className="text-4xl font-display font-bold text-success tracking-tighter">
                        {state.orderData.produced_quantity.toLocaleString()}
                      </strong>
                    </div>
                    <div className="p-8 text-center flex flex-col items-center justify-center space-y-2">
                      <span className="text-xs font-bold uppercase text-muted-foreground tracking-widest">Waste Quantity</span>
                      <strong className="text-4xl font-display font-bold text-destructive tracking-tighter">
                        {state.orderData.waste_quantity.toLocaleString()}
                      </strong>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>
          </div>

          {/* Right Column (Resource Allocation) */}
          <div className="lg:col-span-5 space-y-8">
            <section data-controller-name="Material Requirements">
              <Card className="border-border/50 bg-card shadow-sm">
                <CardHeader className="border-b border-border/50 py-4 px-6 flex flex-row items-center justify-between bg-muted/30">
                  <div className="flex items-center gap-2">
                    <Package className="w-5 h-5 text-warning" />
                    <CardTitle className="text-lg font-header font-semibold">Material Usage</CardTitle>
                  </div>
                  {!state.isLocked && (
                    <Dialog open={state.isAddMaterialOpen} onOpenChange={handlers.setIsAddMaterialOpen}>
                      <DialogTrigger asChild>
                        <Button size="sm" className="h-8 bg-warning text-warning-foreground hover:bg-warning/90 font-bold">
                          <Plus className="w-4 h-4 mr-1" /> Add Material
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-md bg-card border-border">
                        <DialogHeader>
                          <DialogTitle className="font-header text-xl">Add Raw Material</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                          <div className="space-y-2">
                            <Label className="text-xs font-bold uppercase">Material</Label>
                            <Select value={state.selectedMaterialIdToAdd} onValueChange={handlers.setSelectedMaterialIdToAdd}>
                              <SelectTrigger className="bg-muted/20">
                                <SelectValue placeholder="Select raw material" />
                              </SelectTrigger>
                              <SelectContent className="rounded-md">
                                {state.availableMaterials.map(m => (
                                  <SelectItem key={m.raw_material_id} value={m.raw_material_id} className="rounded-md">
                                    {m.material_code} — {m.material_name}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-2">
                            <Label className="text-xs font-bold uppercase">Planned Quantity</Label>
                            <Input
                              type="number"
                              className="px-3 bg-muted/20"
                              placeholder="0.00"
                              value={state.addMaterialQty || ''}
                              onChange={e => handlers.setAddMaterialQty(Number(e.target.value))}
                              min={0}
                            />
                          </div>
                        </div>
                        <DialogFooter className="gap-2">
                          <Button variant="secondary" onClick={() => handlers.setIsAddMaterialOpen(false)}>Cancel</Button>
                          <Button variant="default" className="bg-primary text-primary-foreground" onClick={handlers.confirmAddMaterial}>Confirm Add</Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                  )}
                </CardHeader>
                <CardContent className="p-0">
                  <div className="bg-info/5 px-6 py-2 border-b border-border/50">
                    <p className="text-[10px] text-info font-bold uppercase italic flex items-center gap-2">
                      <AlertCircle className="w-3 h-3" />
                      Notice: Consumption records are immutable once posted.
                    </p>
                  </div>
                  <Table className="border-collapse">
                    <TableHeader className="bg-muted/50">
                      <TableRow className="hover:bg-transparent border-border/50">
                        <TableHead className="text-[10px] font-bold uppercase py-3 px-6">Material</TableHead>
                        <TableHead className="text-[10px] font-bold uppercase py-3 px-4 text-center">Unit</TableHead>
                        <TableHead className="text-[10px] font-bold uppercase py-3 px-4 text-right">Planned</TableHead>
                        <TableHead className="text-[10px] font-bold uppercase py-3 px-4 text-right">Cons.</TableHead>
                        <TableHead className="text-[10px] font-bold uppercase py-3 px-6 text-right"></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {state.formData.order_materials.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={5} className="py-12 text-center text-muted-foreground text-xs italic">
                            No materials allocated to this order.
                          </TableCell>
                        </TableRow>
                      ) : (
                        state.formData.order_materials.map(m => (
                          <TableRow key={m.raw_material_id} className="border-border/50 hover:bg-muted/10 transition-colors">
                            <TableCell className="py-4 px-6 font-medium text-xs">
                              <div className="flex flex-col">
                                <span className="text-foreground">{m.material_name}</span>
                                <span className="text-[10px] text-muted-foreground uppercase font-mono">{m.material_code}</span>
                              </div>
                            </TableCell>
                            <TableCell className="py-4 px-4 text-center text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{m.measurement_unit}</TableCell>
                            <TableCell className="py-4 px-4 text-right">
                              <Input
                                type="number"
                                className="w-20 h-8 ml-auto text-right text-xs bg-muted/20 border-border px-2"
                                value={m.planned_quantity}
                                onChange={e => handlers.handleUpdateMaterialQty(m.raw_material_id, Number(e.target.value))}
                                disabled={state.isLocked}
                                min={0}
                              />
                            </TableCell>
                            <TableCell className="py-4 px-4 text-right text-xs font-mono font-bold text-foreground">
                              {m.consumed_quantity.toFixed(2)}
                            </TableCell>
                            <TableCell className="py-4 px-6 text-right">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                                onClick={() => handlers.handleRemoveMaterial(m.raw_material_id)}
                                disabled={state.isLocked || m.consumed_quantity > 0}
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </section>

            <section data-controller-name="Workforce Assignment">
              <Card className="border-border/50 bg-card shadow-sm">
                <CardHeader className="border-b border-border/50 py-4 px-6 flex flex-row items-center justify-between bg-muted/30">
                  <div className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-primary" />
                    <CardTitle className="text-lg font-header font-semibold">Workforce Assignment</CardTitle>
                  </div>
                  {!state.isLocked && (
                    <Dialog open={state.isAddEmployeeOpen} onOpenChange={handlers.setIsAddEmployeeOpen}>
                      <DialogTrigger asChild>
                        <Button size="sm" className="h-8 bg-primary text-primary-foreground hover:bg-primary/90 font-bold">
                          <Plus className="w-4 h-4 mr-1" /> Assign Employee
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-md bg-card border-border">
                        <DialogHeader>
                          <DialogTitle className="font-header text-xl">Assign Operator</DialogTitle>
                        </DialogHeader>
                        <div className="py-6">
                          <div className="space-y-2">
                            <Label className="text-xs font-bold uppercase tracking-widest">Select Personnel</Label>
                            <Select value={state.selectedEmployeeIdToAdd} onValueChange={handlers.setSelectedEmployeeIdToAdd}>
                              <SelectTrigger className="h-10 bg-muted/20">
                                <SelectValue placeholder="Search employee..." />
                              </SelectTrigger>
                              <SelectContent className="rounded-md">
                                {state.availableEmployees.map(e => (
                                  <SelectItem key={e.employee_id} value={e.employee_id} className="rounded-md">
                                    {e.employee_code} — {e.employee_name}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                        <DialogFooter>
                          <Button variant="secondary" onClick={() => handlers.setIsAddEmployeeOpen(false)}>Cancel</Button>
                          <Button variant="default" className="bg-primary text-primary-foreground" onClick={handlers.confirmAddEmployee}>Assign Personnel</Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                  )}
                </CardHeader>
                <CardContent className="p-0">
                  <Table>
                    <TableHeader className="bg-muted/50">
                      <TableRow className="hover:bg-transparent border-border/50">
                        <TableHead className="text-[10px] font-bold uppercase py-3 px-6">Personnel Profile</TableHead>
                        <TableHead className="text-[10px] font-bold uppercase py-3 px-6">Department</TableHead>
                        <TableHead className="text-[10px] font-bold uppercase py-3 px-6 text-right"></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {state.formData.order_employees.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={3} className="py-12 text-center text-muted-foreground text-xs italic">
                            No employees assigned to this production shift.
                          </TableCell>
                        </TableRow>
                      ) : (
                        state.formData.order_employees.map(e => (
                          <TableRow key={e.employee_id} className="border-border/50 hover:bg-muted/10 transition-colors">
                            <TableCell className="py-4 px-6">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-muted border border-border overflow-hidden">
                                  <EditableImg 
                                    propKey={`avatar-${e.employee_id}`}
                                    keywords={e.employee_name}
                                    className="w-full h-full object-cover"
                                  />
                                </div>
                                <div className="flex flex-col">
                                  <span className="text-xs font-bold text-foreground leading-none">{e.employee_name}</span>
                                  <span className="text-[10px] font-mono text-muted-foreground uppercase mt-1">{e.employee_code}</span>
                                </div>
                              </div>
                            </TableCell>
                            <TableCell className="py-4 px-6">
                              <div className="flex flex-col">
                                <span className="text-xs text-foreground uppercase tracking-wider font-semibold">{e.department}</span>
                                <span className="text-[10px] text-muted-foreground italic">{e.position}</span>
                              </div>
                            </TableCell>
                            <TableCell className="py-4 px-6 text-right">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                                onClick={() => handlers.handleRemoveEmployee(e.employee_id)}
                                disabled={state.isLocked}
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </section>
          </div>

        </div>
      </main>
    </div>
  )
}

export default ProductionOrderEditView;
