import { db } from "@/server/db";
import { portfolios, routineActivities } from "@/server/db/schema";
import { count } from "drizzle-orm";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Briefcase, CalendarDays, Eye, TrendingUp, Users, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AdminRegistrationDialog } from "@/components/dashboard/AdminRegistrationDialog";

export default async function DashboardPage() {
  const [portfolioCount] = await db.select({ value: count() }).from(portfolios);
  const [activityCount] = await db.select({ value: count() }).from(routineActivities);

  const stats = [
    { name: 'Total Portofolio', value: portfolioCount.value, icon: Briefcase, color: 'text-blue-500' },
    { name: 'Kegiatan Rutin', value: activityCount.value, icon: CalendarDays, color: 'text-green-500' },
    { name: 'Estimasi Viewers', value: '1.8k', icon: Eye, color: 'text-purple-500' },
    { name: 'Engagement', value: '84%', icon: TrendingUp, color: 'text-orange-500' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Selamat Datang di Dashboard</h1>
        <p className="text-muted-foreground">Kelola semuanya disini.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.name} className="border-none shadow-sm bg-muted/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.name}</CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground mt-1">+12% dari bulan lalu</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Admin Management Section */}
      <Card className="border-none shadow-sm bg-gradient-to-r from-primary/5 to-primary/10">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Manajemen Admin
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="text-sm text-muted-foreground mb-2">
                Tambahkan admin baru untuk membantu mengelola website.
              </p>
              <div className="text-xs text-muted-foreground">
                Admin akan memiliki akses penuh ke dashboard dan semua fitur manajemen.
              </div>
            </div>
            <AdminRegistrationDialog>
              <Button className="rounded-xl shadow-lg shadow-primary/20">
                <UserPlus className="mr-2 h-4 w-4" />
                Tambah Admin Baru
              </Button>
            </AdminRegistrationDialog>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle>Panduan Pengelola</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm text-muted-foreground leading-relaxed">
            <p>1. Gunakan menu <strong>Portofolio</strong> untuk menambah atau mengubah kegiatan yang sudah selesai atau sedang berjalan.</p>
            <p>2. Menu <strong>Kegiatan Rutin</strong> digunakan untuk agenda berulang seperti rapat bulanan atau kerja bakti.</p>
            <p>3. <strong>Konfigurasi Site</strong> berisi pengaturan teks utama di beranda dan halaman Tentang Kami.</p>
            <p>4. <strong>Manajemen Admin</strong> untuk menambah admin baru yang dapat mengakses dashboard.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
