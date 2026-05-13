"use client";

import { useState, useEffect } from "react";
import {
  Car,
  Users,
  Target,
  Database,
  ArrowUp,
  ArrowDown,
  Clock,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  CalendarDays,
  FileText,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// Orijinal tasarımın statik ikon ve başlık ayarları
const baseStats = [
  { name: "Günlük Girişler", change: "Canlı", trend: "up", icon: Car, description: "Bugün okunan" },
  { name: "Aktif Aboneler", change: "Canlı", trend: "up", icon: Users, description: "Sistemdeki araçlar" },
  { name: "Sistem Doğruluğu", value: "99.2%", change: "Sabit", trend: "up", icon: Target, description: "Plaka tanıma" },
  { name: "Toplam Kayıt", change: "Canlı", trend: "up", icon: Database, description: "Son 200 geçiş" },
];

const weeklyStats = [
  { day: "Pazartesi", entries: 1120 },
  { day: "Salı", entries: 1284 },
  { day: "Çarşamba", entries: 1098 },
  { day: "Perşembe", entries: 1456 },
  { day: "Cuma", entries: 1678 },
  { day: "Cumartesi", entries: 890 },
  { day: "Pazar", entries: 654 },
];

const maxEntries = Math.max(...weeklyStats.map((s) => s.entries));

export default function DashboardPage() {
  const [currentTime, setCurrentTime] = useState(new Date());
  
  // --- PYTHON API İÇİN CANLI DURUMLAR (STATE) ---
  const [gunlukGiris, setGunlukGiris] = useState("0");
  const [aktifAbone, setAktifAbone] = useState("0");
  const [toplamKayit, setToplamKayit] = useState("0");
  const [recentEntriesData, setRecentEntriesData] = useState<any[]>([]);

  // API'den Veri Çekme Fonksiyonu
  const verileriCek = async () => {
    try {
      const API_URL = "http://localhost:8000/api";
      const [resGiris, resAbone] = await Promise.all([
        fetch(`${API_URL}/girisler`),
        fetch(`${API_URL}/aboneler`)
      ]);
      
      const dataGiris = await resGiris.json();
      const dataAbone = await resAbone.json();

      if (dataGiris.durum === "basarili") {
        // 1. Aboneleri say
        if (dataAbone.durum === "basarili") {
          setAktifAbone(dataAbone.veri.length.toString());
        }

        // 2. Günlük girişleri hesapla
        const todayStr = new Date().toDateString();
        let bugunkuSayi = 0;
        
        // 3. Son 6 geçişi tabloya (recentEntries) uygun formata getir
        const formatliGirisler = dataGiris.veri.slice(0, 6).map((g: any) => {
          const d = new Date(g.timestamp.replace(" ", "T"));
          if (!isNaN(d.getTime()) && d.toDateString() === todayStr) bugunkuSayi++;
          
          // Geçiş yapan plaka abone mi diye kontrol et, ismini bul
          const aboneBilgisi = dataAbone.veri?.find((a: any) => a.plate === g.plate);
          const isim = g.is_subscriber && aboneBilgisi ? aboneBilgisi.name || "İsimsiz Abone" : (g.is_subscriber ? "Kayıtlı Araç" : "Misafir");

          return {
            plate: g.plate,
            time: isNaN(d.getTime()) ? g.timestamp : d.toLocaleTimeString("tr-TR", { hour: '2-digit', minute: '2-digit' }),
            status: g.is_subscriber ? "subscriber" : "guest",
            name: isim
          };
        });

        setGunlukGiris(bugunkuSayi.toString());
        setToplamKayit(dataGiris.veri.length.toString());
        setRecentEntriesData(formatliGirisler);
      }
    } catch (error) {
      console.error("API bağlantı hatası:", error);
    }
  };

  useEffect(() => {
    // Saat için interval
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    
    // Veri çekmek için ilk çalıştırma ve interval (5 saniyede bir)
    verileriCek();
    const dataTimer = setInterval(verileriCek, 5000);
    
    return () => {
      clearInterval(timer);
      clearInterval(dataTimer);
    };
  }, []);

  // UI'a basılacak dinamik kart verilerini birleştir
  const currentStats = [
    { ...baseStats[0], value: gunlukGiris },
    { ...baseStats[1], value: aktifAbone },
    { ...baseStats[2] }, // Doğruluk Oranı (Sabit)
    { ...baseStats[3], value: toplamKayit },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">
            Genel Bakış
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Sistem performansı ve kayıt istatistikleri (Canlı API Bağlantılı)
          </p>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Clock className="h-4 w-4" />
          <span className="font-mono">
            {currentTime.toLocaleTimeString("tr-TR")}
          </span>
          <span className="mx-2">|</span>
          <span>{currentTime.toLocaleDateString("tr-TR")}</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {currentStats.map((stat) => (
          <Card key={stat.name} className="relative overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.name}
              </CardTitle>
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                <stat.icon className="h-4 w-4 text-primary" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="flex items-center gap-2 mt-1">
                <span
                  className={`flex items-center text-xs font-medium ${
                    stat.trend === "up" ? "text-success" : "text-destructive"
                  }`}
                >
                  {stat.trend === "up" ? (
                    <ArrowUp className="h-3 w-3 mr-0.5" />
                  ) : (
                    <ArrowDown className="h-3 w-3 mr-0.5" />
                  )}
                  {stat.change}
                </span>
                <span className="text-xs text-muted-foreground">
                  {stat.description}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Weekly Activity Chart (Şimdilik Demo Görünüm) */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-lg">
                <TrendingUp className="h-5 w-5 text-primary" />
                Haftalık Giriş İstatistikleri
              </CardTitle>
              <Badge variant="secondary" className="font-mono">
                Bu Hafta
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {weeklyStats.map((stat) => (
                <div key={stat.day} className="flex items-center gap-4">
                  <span className="w-20 text-sm text-muted-foreground">
                    {stat.day}
                  </span>
                  <div className="flex-1 h-8 bg-muted rounded-lg overflow-hidden">
                    <div
                      className="h-full bg-primary/80 rounded-lg flex items-center justify-end pr-3 transition-all duration-500"
                      style={{ width: `${(stat.entries / maxEntries) * 100}%` }}
                    >
                      <span className="text-xs font-medium text-primary-foreground">
                        {stat.entries.toLocaleString("tr-TR")}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Canlı Son Kayıtlar Listesi */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-lg">
                <FileText className="h-5 w-5 text-primary" />
                Son Geçişler
              </CardTitle>
              <Badge variant="secondary" className="font-mono">
                Canlı
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentEntriesData.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-4">Sistemde geçiş bulunmuyor veya API yükleniyor...</p>
              ) : (
                recentEntriesData.map((entry, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-8 w-8 items-center justify-center rounded-full ${
                          entry.status === "subscriber"
                            ? "bg-success/10"
                            : "bg-warning/10"
                        }`}
                      >
                        {entry.status === "subscriber" ? (
                          <CheckCircle2 className="h-4 w-4 text-success" />
                        ) : (
                          <AlertCircle className="h-4 w-4 text-warning" />
                        )}
                      </div>
                      <div>
                        <p className="text-sm font-mono font-medium">
                          {entry.plate}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {entry.name}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-mono text-muted-foreground">
                        {entry.time}
                      </p>
                      <Badge
                        variant="secondary"
                        className={`text-[10px] mt-1 ${
                          entry.status === "subscriber"
                            ? "bg-success/10 text-success"
                            : "bg-warning/10 text-warning"
                        }`}
                      >
                        {entry.status === "subscriber" ? "Abone" : "Misafir"}
                      </Badge>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Stats Summary */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-success/10">
                <Users className="h-6 w-6 text-success" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Abone Oranı</p>
                <p className="text-2xl font-bold">73%</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <CalendarDays className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Aylık Ortalama</p>
                <p className="text-2xl font-bold">1,247</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-warning/10">
                <AlertCircle className="h-6 w-6 text-warning" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Misafir Girişi</p>
                <p className="text-2xl font-bold">347</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
