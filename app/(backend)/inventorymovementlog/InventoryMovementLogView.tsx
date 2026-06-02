'use client'

import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { 
  History, 
  ArrowUpRight, 
  ArrowDownLeft, 
  Filter, 
  RotateCcw, 
  FileText, 
  Search,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  User,
  ExternalLink,
  Package,
  Layers,
  AlertCircle
} from 'lucide-react'

import { 
  InventoryMovementLogState, 
  InventoryMovementLogHandlers,
  ITEM_TYPE_LABELS,
  MOVEMENT_TYPE_LABELS 
} from '@/backend/hooks/useInventoryMovementLog'
import { InventoryMovementType } from '@/backend/actions/InventoryMovementLog'

interface Props {
  state: InventoryMovementLogState
  handlers: InventoryMovementLogHandlers
}

/**
 * InventoryMovementLogView
 * Industrial Dark ERP style for high-density audit trails.
 */
export const InventoryMovementLogView = ({ state, handlers }: Props) => {
  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      
      {/* 1. Page Header Module */}
      <section className="border-b border-border bg-card" data-controller-name="Movement Log Header">
        <div className="container mx-auto px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <div className="flex items-center gap-3 mb-1">
                <History className="w-6 h-6 text-primary" />
                <h1 className="text-2xl font-bold font-header tracking-tight">Inventory Movements Log</h1>
              </div>
              <p className="text-muted-foreground text-sm">
                Authoritative stock audit trail for all inventory-affecting transactions.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" className="h-9 px-4 hover:bg-accent hover:text-accent-foreground">
                <FileText className="w-4 h-4 mr-2" />
                Export CSV
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Active Context Banner Module */}
      {state.hasActiveContext && (
        <section className="bg-primary/5 border-b border-primary/20" data-controller-name="Context Feedback">
          <div className="container mx-auto px-8 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="bg-primary/20 text-primary border-primary/30 px-3 py-1">
                <AlertCircle className="w-3.5 h-3.5 mr-1.5" />
                Active Context Filtered
              </Badge>
              <span className="text-sm text-primary/80 font-medium">Viewing specific entity audit history.</span>
            </div>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={handlers.handleClearContext}
              className="text-primary hover:bg-primary/10 hover:text-primary-foreground h-8"
            >
              Clear Context
            </Button>
          </div>
        </section>
      )}

      {/* 3. Filter Summary / KPI Module */}
      <section className="bg-background" data-controller-name="Movement KPI Metrics">
        <div className="container mx-auto px-8 pt-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="bg-card border-border shadow-xs">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Total Transactions</span>
                  <History className="w-4 h-4 text-primary" />
                </div>
                <div className="text-3xl font-bold font-header text-foreground">
                  {state.summary.totalTransactions.toLocaleString()}
                </div>
              </CardContent>
            </Card>
            <Card className="bg-card border-border shadow-xs">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Inbound Volume</span>
                  <ArrowUpRight className="w-4 h-4 text-success" />
                </div>
                <div className="text-3xl font-bold font-header text-success">
                  +{state.summary.totalInboundVolume.toLocaleString()}
                </div>
              </CardContent>
            </Card>
            <Card className="bg-card border-border shadow-xs">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Outbound Volume</span>
                  <ArrowDownLeft className="w-4 h-4 text-destructive" />
                </div>
                <div className="text-3xl font-bold font-header text-destructive">
                  -{state.summary.totalOutboundVolume.toLocaleString()}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* 4. Advanced Filter & Control Module */}
      <section className="bg-background" data-controller-name="Filter Grid">
        <div className="container mx-auto px-8 py-6">
          <Card className="bg-card border-border">
            <CardContent className="p-4">
              <div className="flex flex-wrap items-center gap-3">
                {/* Text Search */}
                <div className="flex-1 min-w-[240px]">
                  <Input
                    className="h-9 px-4 bg-background border-input focus:ring-primary"
                    placeholder="Search Keyword / Source Code..."
                    value={state.formValues.keyword}
                    onChange={(e) => handlers.handleFormFieldChange('keyword', e.target.value)}
                  />
                </div>

                {/* Date Range */}
                <div className="flex items-center gap-2">
                  <Input
                    type="date"
                    className="h-9 px-3 w-[160px] bg-background"
                    value={state.formValues.startDate}
                    onChange={(e) => handlers.handleFormFieldChange('startDate', e.target.value)}
                  />
                  <span className="text-muted-foreground">—</span>
                  <Input
                    type="date"
                    className="h-9 px-3 w-[160px] bg-background"
                    value={state.formValues.endDate}
                    onChange={(e) => handlers.handleFormFieldChange('endDate', e.target.value)}
                  />
                </div>

                {/* Type Filters */}
                <Select 
                  value={state.formValues.itemType} 
                  onValueChange={(v) => handlers.handleFormFieldChange('itemType', v as any)}
                >
                  <SelectTrigger className="h-9 w-[180px] bg-background">
                    <SelectValue placeholder="All Item Types" />
                  </SelectTrigger>
                  <SelectContent className="rounded-md">
                    <SelectItem value="ALL">All Item Types</SelectItem>
                    <SelectItem value="RAW_MATERIAL">{ITEM_TYPE_LABELS['RAW_MATERIAL']}</SelectItem>
                    <SelectItem value="FINAL_PRODUCT">{ITEM_TYPE_LABELS['FINAL_PRODUCT']}</SelectItem>
                  </SelectContent>
                </Select>

                <Select 
                  value={state.formValues.movementType} 
                  onValueChange={(v) => handlers.handleFormFieldChange('movementType', v as any)}
                >
                  <SelectTrigger className="h-9 w-[200px] bg-background">
                    <SelectValue placeholder="Movement Type" />
                  </SelectTrigger>
                  <SelectContent className="rounded-md">
                    <SelectItem value="ALL">All Movements</SelectItem>
                    {(Object.keys(MOVEMENT_TYPE_LABELS) as InventoryMovementType[]).map((type) => (
                      <SelectItem key={type} value={type}>{MOVEMENT_TYPE_LABELS[type]}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                {/* Dynamic Filters */}
                <Select 
                  value={state.formValues.userId} 
                  onValueChange={(v) => handlers.handleFormFieldChange('userId', v === 'ALL' ? '' : v)}
                >
                  <SelectTrigger className="h-9 w-[180px] bg-background">
                    <SelectValue placeholder="Operator" />
                  </SelectTrigger>
                  <SelectContent className="rounded-md">
                    <SelectItem value="ALL">All Operators</SelectItem>
                    {state.userOptions.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <div className="flex items-center gap-2 ml-auto">
                  <Button 
                    className="h-9 bg-primary text-primary-foreground hover:bg-primary/90 px-6"
                    onClick={handlers.handleApplyFilters}
                  >
                    <Filter className="w-4 h-4 mr-2" />
                    Apply
                  </Button>
                  <Button 
                    variant="secondary" 
                    className="h-9 px-4 bg-secondary text-secondary-foreground hover:bg-accent"
                    onClick={handlers.handleResetFilters}
                  >
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Reset
                  </Button>
                </div>
              </div>

              {/* Specific Item Sub-Filter (Dense Layout) */}
              <div className="flex flex-wrap gap-3 mt-3 border-t border-border/50 pt-3">
                <Select 
                  value={state.formValues.rawMaterialId || 'ALL'} 
                  onValueChange={(v) => handlers.handleFormFieldChange('rawMaterialId', v === 'ALL' ? '' : v)}
                >
                  <SelectTrigger className="h-8 w-[240px] text-xs bg-muted/30">
                    <div className="flex items-center">
                      <Layers className="w-3 h-3 mr-2 text-muted-foreground" />
                      <SelectValue placeholder="Select Raw Material" />
                    </div>
                  </SelectTrigger>
                  <SelectContent className="rounded-md">
                    <SelectItem value="ALL">All Raw Materials</SelectItem>
                    {state.rawMaterialOptions.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select 
                  value={state.formValues.finalProductId || 'ALL'} 
                  onValueChange={(v) => handlers.handleFormFieldChange('finalProductId', v === 'ALL' ? '' : v)}
                >
                  <SelectTrigger className="h-8 w-[240px] text-xs bg-muted/30">
                    <div className="flex items-center">
                      <Package className="w-3 h-3 mr-2 text-muted-foreground" />
                      <SelectValue placeholder="Select Final Product" />
                    </div>
                  </SelectTrigger>
                  <SelectContent className="rounded-md">
                    <SelectItem value="ALL">All Final Products</SelectItem>
                    {state.finalProductOptions.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* 5. Core Data Matrix (Movement Log Table) */}
      <section className="bg-background" data-controller-name="Movement History Table">
        <div className="container mx-auto px-8 py-2">
          <Card className="bg-card border-border overflow-hidden">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader className="bg-muted/50">
                  <TableRow className="hover:bg-transparent border-border">
                    <TableHead className="w-[180px] text-muted-foreground font-semibold">Timestamp</TableHead>
                    <TableHead className="min-w-[220px] text-muted-foreground font-semibold">Item Details</TableHead>
                    <TableHead className="w-[150px] text-muted-foreground font-semibold">Movement Type</TableHead>
                    <TableHead className="text-right text-muted-foreground font-semibold">Before</TableHead>
                    <TableHead className="text-center text-muted-foreground font-semibold">Change</TableHead>
                    <TableHead className="text-right text-muted-foreground font-semibold">After</TableHead>
                    <TableHead className="w-[180px] text-muted-foreground font-semibold">Source Ref</TableHead>
                    <TableHead className="w-[180px] text-muted-foreground font-semibold">Operator</TableHead>
                    <TableHead className="min-w-[200px] text-muted-foreground font-semibold">Notes</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {state.loading ? (
                    <TableRow>
                      <TableCell colSpan={9} className="h-32 text-center text-muted-foreground">
                        <div className="flex flex-col items-center justify-center gap-2">
                          <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                          <span>Loading audit trails...</span>
                        </div>
                      </TableCell>
                    </TableRow>
                  ) : state.data.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={9} className="h-64 text-center">
                        <div className="flex flex-col items-center justify-center text-muted-foreground">
                          <Search className="w-12 h-12 mb-4 opacity-20" />
                          <p className="text-lg font-medium">No movements found</p>
                          <p className="text-sm">Adjust your filters or try a different search keyword.</p>
                        </div>
                      </TableCell>
                    </TableRow>
                  ) : (
                    state.data.map((item) => (
                      <TableRow key={item.inventorymovement_id} className="border-border hover:bg-muted/20 transition-colors">
                        <TableCell className="text-xs font-medium py-4">
                          <div className="flex flex-col">
                            <span>{new Date(item.inventorymovement_createdAt).toLocaleDateString()}</span>
                            <span className="text-muted-foreground">{new Date(item.inventorymovement_createdAt).toLocaleTimeString()}</span>
                          </div>
                        </TableCell>
                        <TableCell className="py-4">
                          <div className="flex flex-col gap-1.5">
                            <div className="flex items-center gap-2">
                              <Badge 
                                variant="outline" 
                                className={`text-[10px] uppercase tracking-tighter h-5 px-1.5 ${
                                  item.inventorymovement_itemType === 'RAW_MATERIAL' 
                                  ? 'border-blue-500/50 text-blue-400' 
                                  : 'border-purple-500/50 text-purple-400'
                                }`}
                              >
                                {ITEM_TYPE_LABELS[item.inventorymovement_itemType]}
                              </Badge>
                            </div>
                            {item.inventorymovement_itemType === 'RAW_MATERIAL' ? (
                              <button 
                                className="text-left font-bold text-sm text-foreground hover:text-primary transition-colors flex items-center group"
                                onClick={() => handlers.navigateToRawMaterial(item.rawMaterial_id!)}
                              >
                                {item.rawMaterial_name}
                                <span className="text-muted-foreground font-normal ml-2 text-xs">({item.rawMaterial_materialCode})</span>
                              </button>
                            ) : (
                              <button 
                                className="text-left font-bold text-sm text-foreground hover:text-primary transition-colors flex items-center group"
                                onClick={() => handlers.navigateToFinalProduct(item.finalProduct_id!)}
                              >
                                {item.finalProduct_name}
                                <span className="text-muted-foreground font-normal ml-2 text-xs">({item.finalProduct_productCode})</span>
                              </button>
                            )}
                          </div>
                        </TableCell>
                        <TableCell className="py-4">
                          <Badge variant="secondary" className="bg-secondary text-secondary-foreground font-medium text-[11px] whitespace-nowrap">
                            {MOVEMENT_TYPE_LABELS[item.inventorymovement_movementType]}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right font-mono text-sm py-4">
                          {item.inventorymovement_quantityBefore.toLocaleString()}
                        </TableCell>
                        <TableCell className="text-center py-4">
                          <span className={`font-mono text-sm font-bold px-2 py-0.5 rounded ${
                            item.inventorymovement_quantityAfter >= item.inventorymovement_quantityBefore 
                            ? 'text-success bg-success/10' 
                            : 'text-destructive bg-destructive/10'
                          }`}>
                            {handlers.formatChange(item.inventorymovement_quantityBefore, item.inventorymovement_quantityAfter)}
                          </span>
                        </TableCell>
                        <TableCell className="text-right font-mono text-sm font-bold text-foreground py-4">
                          {item.inventorymovement_quantityAfter.toLocaleString()}
                        </TableCell>
                        <TableCell className="py-4">
                          {item.inventorymovement_sourceId ? (
                            <Button 
                              variant="link" 
                              className="p-0 h-auto text-primary hover:text-primary/80 flex items-center text-xs font-mono"
                              onClick={() => handlers.navigateToSource(item.inventorymovement_movementType, item.inventorymovement_sourceId!)}
                            >
                              <ExternalLink className="w-3 h-3 mr-1.5" />
                              {item.inventorymovement_sourceCode || item.inventorymovement_sourceId.substring(0, 8)}
                            </Button>
                          ) : (
                            <span className="text-muted-foreground text-xs">—</span>
                          )}
                        </TableCell>
                        <TableCell className="py-4">
                          <div className="flex items-center gap-2">
                            <Avatar className="h-7 w-7 border border-border">
                              <AvatarImage src={item.createdBy_avatarUrl || undefined} />
                              <AvatarFallback className="text-[10px] bg-secondary text-secondary-foreground">
                                {item.createdBy_fullName?.charAt(0) || <User className="w-3 h-3" />}
                              </AvatarFallback>
                            </Avatar>
                            <span className="text-xs font-medium truncate max-w-[120px]">
                              {item.createdBy_fullName || 'System'}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="py-4">
                          <p className="text-xs text-muted-foreground line-clamp-2 max-w-[250px]" title={item.inventorymovement_notes || ''}>
                            {item.inventorymovement_notes || '-'}
                          </p>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </Card>
        </div>
      </section>

      {/* 6. Pagination Module */}
      <section className="bg-background pb-12" data-controller-name="Table Pagination">
        <div className="container mx-auto px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-4">
              <span>
                Displaying <span className="text-foreground font-semibold">{(state.page - 1) * state.pageSize + 1} - {Math.min(state.page * state.pageSize, state.total)}</span> of <span className="text-foreground font-semibold">{state.total}</span> movements
              </span>
              <div className="flex items-center gap-2">
                <span className="whitespace-nowrap">Rows per page:</span>
                <Select value={String(state.pageSize)} onValueChange={handlers.handlePageSizeChange}>
                  <SelectTrigger className="h-8 w-[100px] bg-card">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="rounded-md">
                    <SelectItem value="50">50 Rows</SelectItem>
                    <SelectItem value="100">100 Rows</SelectItem>
                    <SelectItem value="500">500 Rows</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <Button 
                variant="outline" 
                size="icon"
                className="h-8 w-8"
                disabled={state.page <= 1} 
                onClick={() => handlers.setPage(1)}
              >
                <ChevronsLeft className="h-4 w-4" />
              </Button>
              <Button 
                variant="outline" 
                size="icon"
                className="h-8 w-8"
                disabled={state.page <= 1} 
                onClick={() => handlers.setPage(state.page - 1)}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              
              <div className="flex items-center px-4 h-8 bg-muted/50 rounded-md font-mono text-xs">
                Page {state.page} / {state.totalPages || 1}
              </div>

              <Button 
                variant="outline" 
                size="icon"
                className="h-8 w-8"
                disabled={state.page >= state.totalPages} 
                onClick={() => handlers.setPage(state.page + 1)}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
              <Button 
                variant="outline" 
                size="icon"
                className="h-8 w-8"
                disabled={state.page >= state.totalPages || state.totalPages === 0} 
                onClick={() => handlers.setPage(state.totalPages)}
              >
                <ChevronsRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
