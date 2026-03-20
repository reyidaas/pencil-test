import { createFileRoute } from '@tanstack/react-router'
import { Plus, Search, Download } from 'lucide-react'
import { AppLayout } from '#/components/layout/AppLayout'
import { Button } from '#/components/ui/button'
import { Badge } from '#/components/ui/badge'
import { Input } from '#/components/ui/input'
import { Card, CardContent } from '#/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '#/components/ui/table'

export const Route = createFileRoute('/')({ component: Dashboard })

const rovers = [
  {
    name: 'Mars Pioneer X1',
    model: 'Explorer-4',
    status: 'Available' as const,
    location: 'Valles Marineris',
    rate: '$2,400',
  },
  {
    name: 'Dust Runner 7',
    model: 'Transporter-2',
    status: 'Rented' as const,
    location: 'Olympus Mons',
    rate: '$1,800',
  },
  {
    name: 'Red Pathfinder V',
    model: 'Explorer-4',
    status: 'Available' as const,
    location: 'Gale Crater',
    rate: '$3,100',
  },
  {
    name: 'Crater Hopper II',
    model: 'Scout-1',
    status: 'Maintenance' as const,
    location: 'Jezero Crater',
    rate: '$1,500',
  },
  {
    name: 'Dune Tracker 9',
    model: 'Transporter-2',
    status: 'Available' as const,
    location: 'Syrtis Major',
    rate: '$2,200',
  },
]

const statusClass: Record<string, string> = {
  Available: 'bg-[#B6FFCE]/15 text-[#B6FFCE] border-[#B6FFCE]/25 hover:bg-[#B6FFCE]/15',
  Rented: 'bg-[#FF8400]/15 text-[#FF8400] border-[#FF8400]/25 hover:bg-[#FF8400]/15',
  Maintenance: 'bg-white/8 text-[#B8B9B6] border-white/10 hover:bg-white/8',
}

const metrics = [
  { title: 'Total Rovers', value: '48', sub: '+6 this month', subColor: 'text-[#B6FFCE]' },
  { title: 'Active Rentals', value: '31', sub: '64% utilization', subColor: 'text-[#FF8400]' },
  { title: 'In Maintenance', value: '5', sub: '2 critical', subColor: 'text-[#FF5C33]' },
  { title: 'Revenue (MTD)', value: '$284K', sub: '+12.5%', subColor: 'text-[#B6FFCE]' },
]

function Dashboard() {
  return (
    <AppLayout>
      <div className="p-8 space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h1 className="text-2xl font-semibold font-mono text-white">Rover Dashboard</h1>
            <p className="text-sm text-[#B8B9B6]">Manage and monitor your rover fleet</p>
          </div>
          <Button>
            <Plus />
            Add Rover
          </Button>
        </div>

        {/* Metric Cards */}
        <div className="grid grid-cols-4 gap-4">
          {metrics.map(({ title, value, sub, subColor }) => (
            <Card key={title} className="border-white/8 bg-white/3 rounded-lg gap-0">
              <CardContent className="px-6 py-6">
                <p className="text-sm text-[#B8B9B6]">{title}</p>
                <div className="flex items-end gap-2 mt-1">
                  <span className="text-[2rem] font-semibold font-mono leading-none text-white">
                    {value}
                  </span>
                  <span className={`text-xs pb-0.5 ${subColor}`}>{sub}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Rover Table */}
        <Card className="border-white/8 bg-white/3 rounded-lg gap-0 py-0 overflow-hidden">
          {/* Toolbar */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/8">
            <div className="relative">
              <Search
                size={13}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#B8B9B6] pointer-events-none"
              />
              <Input
                placeholder="Search rovers..."
                className="pl-8 w-56 bg-white/5 border-white/10 text-white placeholder:text-[#B8B9B6]/60 focus-visible:border-white/25 focus-visible:ring-0 h-8 text-sm"
              />
            </div>
            <Button
              variant="outline"
              size="sm"
              className="border-white/10 text-[#B8B9B6] bg-transparent hover:bg-white/5 hover:text-white"
            >
              <Download />
              Export
            </Button>
          </div>

          {/* Table */}
          <Table>
            <TableHeader>
              <TableRow className="border-white/8 hover:bg-transparent">
                <TableHead className="text-[#B8B9B6] font-medium text-xs tracking-wide px-4">
                  Rover Name
                </TableHead>
                <TableHead className="text-[#B8B9B6] font-medium text-xs tracking-wide px-4 w-40">
                  Model
                </TableHead>
                <TableHead className="text-[#B8B9B6] font-medium text-xs tracking-wide px-4 w-36">
                  Status
                </TableHead>
                <TableHead className="text-[#B8B9B6] font-medium text-xs tracking-wide px-4 w-44">
                  Location
                </TableHead>
                <TableHead className="text-[#B8B9B6] font-medium text-xs tracking-wide px-4 w-28">
                  Rate/Day
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rovers.map((rover) => (
                <TableRow key={rover.name} className="border-white/8 hover:bg-white/3">
                  <TableCell className="px-4 py-3 text-white">{rover.name}</TableCell>
                  <TableCell className="px-4 py-3 text-[#B8B9B6]">{rover.model}</TableCell>
                  <TableCell className="px-4 py-3">
                    <Badge className={`rounded ${statusClass[rover.status]}`}>
                      {rover.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="px-4 py-3 text-[#B8B9B6]">{rover.location}</TableCell>
                  <TableCell className="px-4 py-3 font-mono font-medium text-white">
                    {rover.rate}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {/* Table Footer */}
          <div className="px-4 py-3 border-t border-white/8">
            <p className="text-xs text-[#B8B9B6]">Showing 5 of 48 rovers</p>
          </div>
        </Card>
      </div>
    </AppLayout>
  )
}
