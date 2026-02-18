import { useState } from 'react';
import { Download, Calendar, Clock } from 'lucide-react';
import { useGetAllAppointments, useUpdateAppointmentStatus } from '../../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { exportToCSV } from '../../utils/csv';
import { AppointmentStatus } from '../../backend';

export default function AppointmentsManager() {
  const { data: appointments = [], isLoading } = useGetAllAppointments();
  const updateStatus = useUpdateAppointmentStatus();

  const handleStatusChange = (id: bigint, status: AppointmentStatus) => {
    updateStatus.mutate({ id, status });
  };

  const handleExport = () => {
    const exportData = appointments.map(apt => ({
      ID: apt.id.toString(),
      Name: apt.name,
      Email: apt.email,
      Phone: apt.phone,
      Service: apt.serviceId.toString(),
      Date: new Date(Number(apt.scheduledTime) / 1000000).toLocaleString(),
      Status: apt.status,
      Message: apt.message
    }));
    exportToCSV(exportData, `appointments-${new Date().toISOString().split('T')[0]}.csv`);
  };

  const stats = {
    total: appointments.length,
    today: appointments.filter(apt => {
      const aptDate = new Date(Number(apt.scheduledTime) / 1000000);
      const today = new Date();
      return aptDate.toDateString() === today.toDateString();
    }).length,
    pending: appointments.filter(apt => apt.status === AppointmentStatus.pending).length
  };

  const getStatusColor = (status: AppointmentStatus) => {
    switch (status) {
      case AppointmentStatus.pending: return 'bg-yellow-500/10 text-yellow-700 dark:text-yellow-400';
      case AppointmentStatus.approved: return 'bg-green-500/10 text-green-700 dark:text-green-400';
      case AppointmentStatus.completed: return 'bg-blue-500/10 text-blue-700 dark:text-blue-400';
      case AppointmentStatus.cancelled: return 'bg-red-500/10 text-red-700 dark:text-red-400';
      default: return '';
    }
  };

  if (isLoading) {
    return <div className="text-center py-8">Loading appointments...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Bookings</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Today's Visits</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.today}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <Badge variant="outline">{stats.pending}</Badge>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.pending}</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Appointments</CardTitle>
              <CardDescription>Manage and track all appointments</CardDescription>
            </div>
            <Button onClick={handleExport} variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export CSV
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Contact</TableHead>
                  <TableHead>Date & Time</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {appointments.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center text-muted-foreground">
                      No appointments yet
                    </TableCell>
                  </TableRow>
                ) : (
                  appointments.map((apt) => (
                    <TableRow key={apt.id.toString()}>
                      <TableCell className="font-medium">{apt.name}</TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <div>{apt.email}</div>
                          <div className="text-muted-foreground">{apt.phone}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        {new Date(Number(apt.scheduledTime) / 1000000).toLocaleString()}
                      </TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(apt.status)}>
                          {apt.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Select
                          value={apt.status}
                          onValueChange={(value) => handleStatusChange(apt.id, value as AppointmentStatus)}
                        >
                          <SelectTrigger className="w-[140px]">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value={AppointmentStatus.pending}>Pending</SelectItem>
                            <SelectItem value={AppointmentStatus.approved}>Approved</SelectItem>
                            <SelectItem value={AppointmentStatus.completed}>Completed</SelectItem>
                            <SelectItem value={AppointmentStatus.cancelled}>Cancelled</SelectItem>
                          </SelectContent>
                        </Select>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
