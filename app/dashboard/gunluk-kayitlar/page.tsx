"use client";

import { useState } from "react";
import {
  CalendarDays,
  Download,
  TrendingUp,
  TrendingDown,
  Car,
  Users,
  Clock,
  BarChart3,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface MonthlyStats {
  month: string;
  totalEntries: number;
  subscriberEntries: number;
  guestEntries: number;
  averageDaily: number;
  peakDay: string;
  peakDayCount: number;
}

const monthlyData: MonthlyStats[] = [
  {
    month: "Ocak 2024",
    totalEntries: 38542,
    subscriberEntries: 32156,
    guestEntries: 6386,
    averageDaily: 1243,
    peakDay: "15 Ocak",
    peakDayCount: 1856,
  },
  {
    month: "Şubat 2024",
    totalEntries: 35218,
    subscriberEntries: 29874,
    guestEntries: 5344,
    averageDaily: 1214,
    peakDay: "22 Şubat",
    peakDayCount: 1723,
  },
  {
    month: "Mart 2024",
    totalEntries: 42156,
    subscriberEntries: 35482,
    guestEntries: 6674,
    averageDaily: 1360,
    peakDay: "8 Mart",
    peakDayCount: 1945,
  },
  {
    month: "Nisan 2024",
    totalEntries: 39874,
    subscriberEntries: 33621,
    guestEntries: 6253,
    averageDaily: 1329,
    peakDay: "12 Nisan",
    peakDayCount: 1812,
  },
  {
    month: "Mayıs 2024",
    totalEntries: 41523,
    subscriberEntries: 34896,
    guestEntries: 6627,
    averageDaily: 1339,
    peakDay: "20 Mayıs",
    peakDayCount: 1876,
  },
];

const dailyBreakdown = [
  { day: "Pazartesi", average: 1450, percentage: 18 },
  { day: "Salı", average: 1380, percentage: 17 },
  { day: "Çarşamba", average: 1420, percentage: 18 },
  { day: "Perşembe", average: 1350, percentage: 17 },
  { day: "Cuma", average: 1520, percentage: 19 },
  { day: "Cumartesi", average: 580, percentage: 7 },
  { day: "Pazar", average: 320, percentage: 4 },
];

export default function MonthlyReportsPage() {
  const [selectedMonth, setSelectedMonth] = useState("Mayıs 2024");
  const currentData = monthlyData.find((m) => m.month === selectedMonth);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">
            Aylık Raporlar
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Aylık giriş-çıkış istatistiklerini ve trendleri inceleyin
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Select value={selectedMonth} onValueChange={setSelectedMonth}>
            <SelectTrigger className="w-[180px]">
              <CalendarDays className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Ay seçin" />
            </SelectTrigger>
            <SelectContent>
              {monthlyData.map((data) => (
                <SelectItem key={data.month} value={data.month}>
                  {data.month}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            PDF İndir
          </Button>
        </div>
      </div>

      {/* Overview Stats */}
      {currentData && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <Car className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">
                      Toplam Giriş
                    </p>
                    <p className="text-2xl font-bold">
                      {currentData.totalEntries.toLocaleString("tr-TR")}
                    </p>
                  </div>
                </div>
                <div className="flex items-center text-success text-sm">
                  <TrendingUp className="h-4 w-4 mr-1" />
                  +4.2%
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-success/10">
                    <Users className="h-6 w-6 text-success" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Abone Girişi</p>
                    <p className="text-2xl font-bold">
                      {currentData.subscriberEntries.toLocaleString("tr-TR")}
                    </p>
                  </div>
                </div>
                <div className="flex items-center text-success text-sm">
                  <TrendingUp className="h-4 w-4 mr-1" />
                  +3.8%
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-warning/10">
                    <AlertCircle className="h-6 w-6 text-warning" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">
                      Misafir Girişi
                    </p>
                    <p className="text-2xl font-bold">
                      {currentData.guestEntries.toLocaleString("tr-TR")}
                    </p>
                  </div>
                </div>
                <div className="flex items-center text-destructive text-sm">
                  <TrendingDown className="h-4 w-4 mr-1" />
                  -2.1%
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">
                      Günlük Ortalama
                    </p>
                    <p className="text-2xl font-bold">
                      {currentData.averageDaily.toLocaleString("tr-TR")}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Charts Row */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Daily Distribution */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Günlük Dağılım
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {dailyBreakdown.map((day) => (
                <div key={day.day} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">{day.day}</span>
                    <span className="text-muted-foreground">
                      {day.average} giriş ({day.percentage}%)
                    </span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full transition-all"
                      style={{ width: `${day.percentage * 5}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Peak Times */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Yoğun Saatler
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-4 gap-2">
              {Array.from({ length: 24 }, (_, i) => {
                const hour = i;
                const intensity =
                  hour >= 8 && hour <= 9
                    ? 100
                    : hour >= 17 && hour <= 18
                      ? 90
                      : hour >= 12 && hour <= 13
                        ? 70
                        : hour >= 10 && hour <= 16
                          ? 50
                          : hour >= 7 && hour <= 20
                            ? 30
                            : 10;

                return (
                  <div key={hour} className="text-center">
                    <div
                      className="h-16 rounded-md mb-1 transition-colors"
                      style={{
                        backgroundColor: `oklch(0.55 0.2 265 / ${intensity}%)`,
                      }}
                    />
                    <span className="text-xs text-muted-foreground">
                      {hour.toString().padStart(2, "0")}:00
                    </span>
                  </div>
                );
              })}
            </div>
            <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
              <div className="flex items-center gap-2 text-sm">
                <div className="h-3 w-3 rounded bg-primary" />
                <span className="text-muted-foreground">Yoğun</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="h-3 w-3 rounded bg-primary/50" />
                <span className="text-muted-foreground">Orta</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="h-3 w-3 rounded bg-primary/20" />
                <span className="text-muted-foreground">Düşük</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Monthly Comparison Table */}
      <Card>
        <CardHeader>
          <CardTitle>Aylık Karşılaştırma</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Ay
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Toplam Giriş
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Abone
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Misafir
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider hidden md:table-cell">
                    Günlük Ort.
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider hidden lg:table-cell">
                    En Yoğun Gün
                  </th>
                </tr>
              </thead>
              <tbody>
                {monthlyData.map((data, index) => (
                  <tr
                    key={data.month}
                    className={`border-b border-border/50 hover:bg-muted/50 transition-colors ${
                      data.month === selectedMonth ? "bg-primary/5" : ""
                    }`}
                  >
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <CalendarDays className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium">{data.month}</span>
                        {data.month === selectedMonth && (
                          <Badge variant="secondary" className="text-xs">
                            Seçili
                          </Badge>
                        )}
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="font-mono">
                        {data.totalEntries.toLocaleString("tr-TR")}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-success" />
                        <span className="font-mono">
                          {data.subscriberEntries.toLocaleString("tr-TR")}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <AlertCircle className="h-4 w-4 text-warning" />
                        <span className="font-mono">
                          {data.guestEntries.toLocaleString("tr-TR")}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-4 hidden md:table-cell">
                      <span className="font-mono text-muted-foreground">
                        {data.averageDaily.toLocaleString("tr-TR")}
                      </span>
                    </td>
                    <td className="py-4 px-4 hidden lg:table-cell">
                      <div className="text-sm">
                        <span className="text-foreground">{data.peakDay}</span>
                        <span className="text-muted-foreground ml-2">
                          ({data.peakDayCount.toLocaleString("tr-TR")} giriş)
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
