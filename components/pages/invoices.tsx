"use client"

import { FileText, Download, Filter, Search, Calendar, Plus, Eye, MoreHorizontal } from 'lucide-react'
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const invoiceStats = [
  { title: "Total Invoices", value: "156", change: "+12", changeType: "positive" },
  { title: "Paid Invoices", value: "124", change: "+8", changeType: "positive" },
  { title: "Pending Amount", value: "$45,230", change: "+15%", changeType: "neutral" },
  { title: "Overdue", value: "8", change: "-2", changeType: "negative" }
]

const invoices = [
  {
    id: "INV-001",
    client: "Acme Corporation",
    amount: 5500,
    issueDate: "2024-02-01",
    dueDate: "2024-02-15",
    status: "Paid",
    description: "Web Development Services"
  },
  {
    id: "INV-002",
    client: "Tech Solutions Ltd",
    amount: 3200,
    issueDate: "2024-02-05",
    dueDate: "2024-02-20",
    status: "Pending",
    description: "UI/UX Design Project"
  },
  {
    id: "INV-003",
    client: "Digital Agency",
    amount: 7800,
    issueDate: "2024-01-28",
    dueDate: "2024-02-12",
    status: "Overdue",
    description: "Mobile App Development"
  },
  {
    id: "INV-004",
    client: "StartupXYZ",
    amount: 2400,
    issueDate: "2024-02-08",
    dueDate: "2024-02-22",
    status: "Draft",
    description: "Consulting Services"
  },
  {
    id: "INV-005",
    client: "Enterprise Corp",
    amount: 12500,
    issueDate: "2024-02-10",
    dueDate: "2024-02-25",
    status: "Sent",
    description: "System Integration"
  }
]

export function InvoicesContent() {
  return (
    <div className="space-y-6 min-h-screen">
      {/* Invoice Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {invoiceStats.map((stat, index) => (
          <Card key={index} className="bg-card text-card-foreground border-border shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold mb-1">{stat.value}</div>
              <div className="flex items-center gap-2 text-xs">
                <span className={stat.changeType === 'positive' ? 'text-green-400' : stat.changeType === 'negative' ? 'text-red-400' : 'text-muted-foreground'}>{stat.change}</span>
                <span className="text-muted-foreground">this month</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Invoices Table */}
      <Card className="bg-card text-card-foreground border-border shadow-sm">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>All Invoices</CardTitle>
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input 
                  placeholder="Search invoices..." 
                  className="pl-10 w-64 border-border bg-muted text-foreground placeholder:text-muted-foreground"
                />
              </div>
              <Button variant="outline" size="sm" className="border-border text-muted-foreground">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </Button>
              <Button variant="outline" size="sm" className="border-border text-muted-foreground">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                New Invoice
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="border-border">
                <TableHead className="text-muted-foreground">Invoice ID</TableHead>
                <TableHead className="text-muted-foreground">Client</TableHead>
                <TableHead className="text-muted-foreground">Amount</TableHead>
                <TableHead className="text-muted-foreground">Issue Date</TableHead>
                <TableHead className="text-muted-foreground">Due Date</TableHead>
                <TableHead className="text-muted-foreground">Status</TableHead>
                <TableHead className="text-muted-foreground">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {invoices.map((invoice) => (
                <TableRow key={invoice.id} className="border-border">
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4 text-muted-foreground" />
                      <span className="font-medium">{invoice.id}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">{invoice.client}</div>
                      <div className="text-xs text-muted-foreground">{invoice.description}</div>
                    </div>
                  </TableCell>
                  <TableCell className="font-semibold">${invoice.amount.toLocaleString()}</TableCell>
                  <TableCell className="text-muted-foreground">{invoice.issueDate}</TableCell>
                  <TableCell className="text-muted-foreground">{invoice.dueDate}</TableCell>
                  <TableCell>
                    <Badge className={
                      invoice.status === 'Paid' ? 'bg-green-600 text-white' :
                      invoice.status === 'Pending' ? 'bg-amber-500 text-black' :
                      invoice.status === 'Overdue' ? 'bg-red-500 text-white' :
                      invoice.status === 'Sent' ? 'bg-blue-600 text-white' : 'bg-neutral-600 text-white'
                    }>
                      {invoice.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
                        <Download className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
