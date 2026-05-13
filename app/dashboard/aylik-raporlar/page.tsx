"use client";

import { useState, useEffect } from "react";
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

// API'den hesaplayacağımız dinamik veri yapısı
interface MonthlyStats {
  month: string;
  totalEntries: number;
  subscriberEntries: number;
  guestEntries: number;
  averageDaily: number;
  peakDay: string;
  peakDayCount: number;
  dayDistribution: { day: string; average: number; percentage: number }[];
  hourlyIntensity: number[]; // 24 saatlik yoğunluk (0-100 arası)
}

export default function MonthlyReportsPage() {
  const [monthlyData, setMonthlyData] = useState<MonthlyStats[]>([]);
  const [selectedMonth, setSelectedMonth] = useState<string>("");
  const [isLoading, setIsLoading] = useState(true);

  // ==========================================
  // PYTHON API'DEN GERÇEK VERİLERİ ÇEK VE GRAFİKLERİ HESAPLA
  // ==========================================
  useEffect(() => {
    const fetchAndCalculate = async () => {
      try {
        const res = await fetch("http://localhost:8000/api/girisler");
        const data = await res.json();

        if (data.durum === "basarili") {
          const grouped: Record<string, any> = {};
          const gunIsimleri = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"];

          // 1. Gelen tüm geçişleri aylara göre ayır
          data.veri.forEach((g: any) => {
            const d = new Date(g.timestamp.replace(" ", "T"));
            if (isNaN(d.getTime())) return;

            const monthStr = d.toLocaleDateString("tr-TR", { month: "long", year: "numeric" });
            const dayOfWeek = d.getDay(); // 0 (Pazar) - 6 (Cumartesi)
            const hour = d.getHours(); // 0 - 23
            const dateStr = d.toLocaleDateString("tr-TR");

            if (!grouped[monthStr]) {
              grouped[monthStr] = {
                total: 0, sub: 0, guest: 0, 
                dates: {}, // En yoğun günü bulmak için
                days: [0,0,0,0,0,0,0], // Haftanın günleri sayacı
                hours: new Array(24).fill(0) // 24 saat sayacı
              };
            }

            grouped[monthStr].total++;
            if (g.is_subscriber) grouped[monthStr].sub++;
            else grouped[monthStr].guest++;

            if (!grouped[monthStr].dates[dateStr]) grouped[monthStr].dates[dateStr] = 0;
            grouped[monthStr].dates[dateStr]++;
            
            grouped[monthStr].days[dayOfWeek]++;
            grouped[monthStr].hours[hour]++;
          });

          // 2. Grafikler için yüzdelik dilimleri hesapla
          const calculatedData: MonthlyStats[] = Object.keys(grouped).map(month => {
            const m = grouped[month];
            
            // En yoğun gün
            let pDay = "-";
            let pCount = 0;
            Object.keys(m.dates).forEach(date => {
              if (m.dates[date] > pCount) { pCount = m.dates[date]; pDay = date; }
            });

            const activeDaysCount = Object.keys(m.dates).length || 1;

            // Günlük Dağılım (Pazartesi'den başlayacak şekilde sırala)
            const dayDist = [1, 2, 3, 4, 5, 6, 0].map(index => {
              const count = m.days[index];
              const pct = m.total > 0 ? Math.round((count / m.total) * 100) : 0;
              return { day: gunIsimleri[index], average: count, percentage: pct };
            });

            // Saatlik Yoğunluk (En yüksek saate göre 0-100 arası normalize et)
            const maxHour = Math.max(...m.hours) || 1;
            const hourInt = m.hours.map((h: number) => Math.round((h / maxHour) * 100));

            return {
              month: month,
              totalEntries: m.total,
              subscriberEntries: m.sub,
              guestEntries: m.guest,
              averageDaily: Math.round(m.total / activeDaysCount),
              peakDay: pDay,
              peakDayCount: pCount,
              dayDistribution: dayDist,
              hourlyIntensity: hourInt
            };
          });

          // En yeni ay en üstte olsun
          calculatedData.sort((a, b) => b.month.localeCompare(a.month));

          setMonthlyData(calculatedData);
          if (calculatedData.length > 0) setSelectedMonth(calculatedData[0].month);
        }
      } catch (error) {
        console.error("Veriler alınamadı:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchAndCalculate();
  }, []);

  const currentData = monthlyData.find(m => m.month === selectedMonth);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Aylık Raporlar</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Gerçek kamera geçişlerine dayalı aylık istatistikler ve trendler
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Select value={selectedMonth} onValueChange={setSelectedMonth} disabled={monthlyData.length === 0}>
            <SelectTrigger className="w-[180px]">
              <CalendarDays className="h-4 w-4 mr-2" />
              <SelectValue placeholder={isLoading ? "Yükleniyor..." : "Ay seçin"} />
            </SelectTrigger>
            <SelectContent>
              {monthlyData.map((data) => (
                <SelectItem key={data.month} value={data.month}>{data.month}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button variant="outline"><Download className="h-4 w-4 mr-2" /> PDF İndir</Button>
        </div>
      </div>

      {!currentData && !isLoading ? (
        <Card className="bg-muted/50 border-dashed">
          <CardContent className="pt-6 text-center text-muted-foreground py-16">
            <BarChart3 className="h-12 w-12 mx-auto mb-4 opacity-40" />
            <h3 className="text-lg font-medium text-foreground mb-2">Henüz Veri Yok</h3>
            <p>Otoparka araç giriş-çıkışı yapıldıkça grafikler burada otomatik oluşacaktır.</p>
          </CardContent>
        </Card>
      ) : currentData && (
        <>
          {/* Overview Stats */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10"><Car className="h-6 w-6 text-primary" /></div>
                  <div><p className="text-sm text-muted-foreground">Toplam Giriş</p><p className="text-2xl font-bold">{currentData.totalEntries}</p></div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-success/10"><Users className="h-6 w-6 text-success" /></div>
                  <div><p className="text-sm text-muted-foreground">Abone Girişi</p><p className="text-2xl font-bold">{currentData.subscriberEntries}</p></div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-warning/10"><AlertCircle className="h-6 w-6 text-warning" /></div>
                  <div><p className="text-sm text-muted-foreground">Misafir Girişi</p><p className="text-2xl font-bold">{currentData.guestEntries}</p></div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10"><Clock className="h-6 w-6 text-primary" /></div>
                  <div><p className="text-sm text-muted-foreground">Günlük Ortalama</p><p className="text-2xl font-bold">{currentData.averageDaily}</p></div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Charts Row */}
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Daily Distribution */}
            <Card>
              <CardHeader><CardTitle className="flex items-center gap-2"><BarChart3 className="h-5 w-5" /> Günlük Dağılım</CardTitle></CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {currentData.dayDistribution.map((day) => (
                    <div key={day.day} className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium">{day.day}</span>
                        <span className="text-muted-foreground">{day.average} giriş ({day.percentage}%)</span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div className="h-full bg-primary rounded-full transition-all duration-1000" style={{ width: `${day.percentage}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Peak Times */}
            <Card>
              <CardHeader><CardTitle className="flex items-center gap-2"><Clock className="h-5 w-5" /> Yoğun Saatler</CardTitle></CardHeader>
              <CardContent>
                <div className="grid grid-cols-4 gap-2">
                  {currentData.hourlyIntensity.map((intensity, hour) => (
                    <div key={hour} className="text-center">
                      <div
                        className="h-16 rounded-md mb-1 transition-colors duration-1000"
                        style={{ backgroundColor: `oklch(0.55 0.2 265 / ${intensity > 0 ? Math.max(10, intensity) : 5}%)` }}
                      />
                      <span className="text-xs text-muted-foreground">{hour.toString().padStart(2, "0")}:00</span>
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                  <div className="flex items-center gap-2 text-sm"><div className="h-3 w-3 rounded bg-primary" /><span className="text-muted-foreground">Yoğun</span></div>
                  <div className="flex items-center gap-2 text-sm"><div className="h-3 w-3 rounded bg-primary/50" /><span className="text-muted-foreground">Orta</span></div>
                  <div className="flex items-center gap-2 text-sm"><div className="h-3 w-3 rounded bg-primary/20" /><span className="text-muted-foreground">Düşük</span></div>
                </div>
              </CardContent>
            </Card>
          </div>
        </>
      )}
    </div>
  );
}
