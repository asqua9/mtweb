"use client";

import { useState } from "react";
import {
  Save,
  Bell,
  Database,
  Shield,
  Server,
  CheckCircle2,
  XCircle,
  RefreshCw,
  HardDrive,
  Clock,
  Download,
  Trash2,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    // Notification Settings
    emailNotifications: true,
    smsNotifications: false,
    alertOnUnknownPlate: true,
    dailyReportEmail: true,

    // Data Retention Settings
    dataRetentionDays: "90",
    autoDeleteOldData: true,
    archiveBeforeDelete: true,

    // Backup Settings
    autoBackup: true,
    backupFrequency: "daily",
    backupTime: "03:00",
    backupLocation: "cloud",
    keepBackupCount: "7",

    // API Settings
    apiEndpoint: "https://api.mt9tech.com/alpr",
    apiKey: "mt9_live_xxxxx",
  });

  const [isSaving, setIsSaving] = useState(false);
  const [lastBackup, setLastBackup] = useState("09.05.2026 03:00");

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
    }, 1000);
  };

  const handleManualBackup = () => {
    setLastBackup(new Date().toLocaleString("tr-TR"));
  };

  const systemStatus = [
    { name: "API Bağlantısı", status: "online", latency: "45ms" },
    { name: "Veritabanı", status: "online", latency: "12ms" },
    { name: "Yedekleme Servisi", status: "online", latency: "85ms" },
    { name: "Depolama", status: "online", usage: "67%" },
  ];

  const storageInfo = {
    total: "500 GB",
    used: "335 GB",
    available: "165 GB",
    percentage: 67,
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Ayarlar</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Veri saklama ve yedekleme ayarlarını yönetin
          </p>
        </div>
        <Button onClick={handleSave} disabled={isSaving}>
          {isSaving ? (
            <>
              <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
              Kaydediliyor...
            </>
          ) : (
            <>
              <Save className="h-4 w-4 mr-2" />
              Değişiklikleri Kaydet
            </>
          )}
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Settings */}
        <div className="lg:col-span-2 space-y-6">
          {/* Data Retention Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="h-5 w-5" />
                Veri Saklama Politikası
              </CardTitle>
              <CardDescription>
                Kayıtların ne kadar süre saklanacağını belirleyin
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="retention">Veri Saklama Süresi</Label>
                  <Select
                    value={settings.dataRetentionDays}
                    onValueChange={(value) =>
                      setSettings({ ...settings, dataRetentionDays: value })
                    }
                  >
                    <SelectTrigger id="retention">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="30">30 Gün</SelectItem>
                      <SelectItem value="60">60 Gün</SelectItem>
                      <SelectItem value="90">90 Gün</SelectItem>
                      <SelectItem value="180">180 Gün</SelectItem>
                      <SelectItem value="365">1 Yıl</SelectItem>
                      <SelectItem value="730">2 Yıl</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-muted-foreground">
                    Bu süreden eski kayıtlar otomatik olarak temizlenir
                  </p>
                </div>
                <div className="space-y-2">
                  <Label>Depolama Kullanımı</Label>
                  <div className="h-10 bg-muted rounded-lg overflow-hidden flex items-center">
                    <div
                      className="h-full bg-primary flex items-center justify-center transition-all"
                      style={{ width: `${storageInfo.percentage}%` }}
                    >
                      <span className="text-xs font-medium text-primary-foreground">
                        {storageInfo.percentage}%
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {storageInfo.used} / {storageInfo.total} kullanılıyor
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Eski Verileri Otomatik Sil</Label>
                  <p className="text-sm text-muted-foreground">
                    Saklama süresini aşan kayıtları otomatik sil
                  </p>
                </div>
                <Switch
                  checked={settings.autoDeleteOldData}
                  onCheckedChange={(checked) =>
                    setSettings({ ...settings, autoDeleteOldData: checked })
                  }
                />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Silmeden Önce Arşivle</Label>
                  <p className="text-sm text-muted-foreground">
                    Silinen veriler önce arşive taşınsın
                  </p>
                </div>
                <Switch
                  checked={settings.archiveBeforeDelete}
                  onCheckedChange={(checked) =>
                    setSettings({ ...settings, archiveBeforeDelete: checked })
                  }
                />
              </div>
              <div className="pt-4 border-t">
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="destructive" size="sm">
                      <Trash2 className="h-4 w-4 mr-2" />
                      Eski Verileri Şimdi Temizle
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Eski verileri silmek istediğinize emin misiniz?</AlertDialogTitle>
                      <AlertDialogDescription>
                        Bu işlem, {settings.dataRetentionDays} günden eski tüm kayıtları silecektir.
                        {settings.archiveBeforeDelete && " Silinen veriler önce arşivlenecektir."}
                        Bu işlem geri alınamaz.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>İptal</AlertDialogCancel>
                      <AlertDialogAction className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                        Evet, Temizle
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </CardContent>
          </Card>

          {/* Backup Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <HardDrive className="h-5 w-5" />
                Yedekleme Ayarları
              </CardTitle>
              <CardDescription>
                Otomatik yedekleme yapılandırmasını yönetin
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/10">
                    <CheckCircle2 className="h-5 w-5 text-success" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Son Yedekleme</p>
                    <p className="text-xs text-muted-foreground">{lastBackup}</p>
                  </div>
                </div>
                <Button variant="outline" size="sm" onClick={handleManualBackup}>
                  <Download className="h-4 w-4 mr-2" />
                  Şimdi Yedekle
                </Button>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="backup-freq">Yedekleme Sıklığı</Label>
                  <Select
                    value={settings.backupFrequency}
                    onValueChange={(value) =>
                      setSettings({ ...settings, backupFrequency: value })
                    }
                  >
                    <SelectTrigger id="backup-freq">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="hourly">Saatlik</SelectItem>
                      <SelectItem value="daily">Günlük</SelectItem>
                      <SelectItem value="weekly">Haftalık</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="backup-time">Yedekleme Saati</Label>
                  <Select
                    value={settings.backupTime}
                    onValueChange={(value) =>
                      setSettings({ ...settings, backupTime: value })
                    }
                  >
                    <SelectTrigger id="backup-time">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="00:00">00:00</SelectItem>
                      <SelectItem value="03:00">03:00</SelectItem>
                      <SelectItem value="06:00">06:00</SelectItem>
                      <SelectItem value="12:00">12:00</SelectItem>
                      <SelectItem value="18:00">18:00</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="backup-location">Yedekleme Konumu</Label>
                  <Select
                    value={settings.backupLocation}
                    onValueChange={(value) =>
                      setSettings({ ...settings, backupLocation: value })
                    }
                  >
                    <SelectTrigger id="backup-location">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cloud">Bulut Depolama</SelectItem>
                      <SelectItem value="local">Yerel Sunucu</SelectItem>
                      <SelectItem value="both">Her İkisi</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="keep-backup">Saklanacak Yedek Sayısı</Label>
                  <Select
                    value={settings.keepBackupCount}
                    onValueChange={(value) =>
                      setSettings({ ...settings, keepBackupCount: value })
                    }
                  >
                    <SelectTrigger id="keep-backup">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="3">Son 3 yedek</SelectItem>
                      <SelectItem value="7">Son 7 yedek</SelectItem>
                      <SelectItem value="14">Son 14 yedek</SelectItem>
                      <SelectItem value="30">Son 30 yedek</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Otomatik Yedekleme</Label>
                  <p className="text-sm text-muted-foreground">
                    Belirlenen programa göre otomatik yedekleme yap
                  </p>
                </div>
                <Switch
                  checked={settings.autoBackup}
                  onCheckedChange={(checked) =>
                    setSettings({ ...settings, autoBackup: checked })
                  }
                />
              </div>
            </CardContent>
          </Card>

          {/* Notification Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Bildirim Ayarları
              </CardTitle>
              <CardDescription>
                Bildirim tercihlerini ve uyarıları yapılandırın
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>E-posta Bildirimleri</Label>
                  <p className="text-sm text-muted-foreground">
                    Önemli olaylar için e-posta al
                  </p>
                </div>
                <Switch
                  checked={settings.emailNotifications}
                  onCheckedChange={(checked) =>
                    setSettings({ ...settings, emailNotifications: checked })
                  }
                />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>SMS Bildirimleri</Label>
                  <p className="text-sm text-muted-foreground">
                    Kritik uyarılar için SMS al
                  </p>
                </div>
                <Switch
                  checked={settings.smsNotifications}
                  onCheckedChange={(checked) =>
                    setSettings({ ...settings, smsNotifications: checked })
                  }
                />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Bilinmeyen Plaka Uyarısı</Label>
                  <p className="text-sm text-muted-foreground">
                    Tanınmayan plaka tespit edildiğinde bildirim gönder
                  </p>
                </div>
                <Switch
                  checked={settings.alertOnUnknownPlate}
                  onCheckedChange={(checked) =>
                    setSettings({ ...settings, alertOnUnknownPlate: checked })
                  }
                />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Günlük Rapor E-postası</Label>
                  <p className="text-sm text-muted-foreground">
                    Her gün özet rapor e-postası al
                  </p>
                </div>
                <Switch
                  checked={settings.dailyReportEmail}
                  onCheckedChange={(checked) =>
                    setSettings({ ...settings, dailyReportEmail: checked })
                  }
                />
              </div>
            </CardContent>
          </Card>

          {/* API Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                API Yapılandırması
              </CardTitle>
              <CardDescription>
                API bağlantı ayarlarını yapılandırın
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="api-endpoint">API Endpoint</Label>
                <Input
                  id="api-endpoint"
                  value={settings.apiEndpoint}
                  onChange={(e) =>
                    setSettings({ ...settings, apiEndpoint: e.target.value })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="api-key">API Anahtarı</Label>
                <Input
                  id="api-key"
                  type="password"
                  value={settings.apiKey}
                  onChange={(e) =>
                    setSettings({ ...settings, apiKey: e.target.value })
                  }
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* System Status Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Server className="h-5 w-5" />
                Sistem Durumu
              </CardTitle>
              <CardDescription>Gerçek zamanlı bağlantı durumu</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {systemStatus.map((service) => (
                  <div
                    key={service.name}
                    className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                  >
                    <div className="flex items-center gap-3">
                      {service.status === "online" ? (
                        <CheckCircle2 className="h-5 w-5 text-success" />
                      ) : (
                        <XCircle className="h-5 w-5 text-destructive" />
                      )}
                      <div>
                        <p className="text-sm font-medium">{service.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {service.latency ? `Gecikme: ${service.latency}` : `Kullanım: ${service.usage}`}
                        </p>
                      </div>
                    </div>
                    <Badge
                      variant="secondary"
                      className={
                        service.status === "online"
                          ? "bg-success/10 text-success"
                          : "bg-destructive/10 text-destructive"
                      }
                    >
                      {service.status === "online" ? "Çevrimiçi" : "Çevrimdışı"}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Yedekleme Geçmişi
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { date: "09.05.2026 03:00", size: "2.4 GB", status: "success" },
                  { date: "08.05.2026 03:00", size: "2.3 GB", status: "success" },
                  { date: "07.05.2026 03:00", size: "2.3 GB", status: "success" },
                  { date: "06.05.2026 03:00", size: "2.2 GB", status: "success" },
                  { date: "05.05.2026 03:00", size: "2.1 GB", status: "success" },
                ].map((backup, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between text-sm p-2 rounded bg-muted/30"
                  >
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-success" />
                      <span className="text-muted-foreground">{backup.date}</span>
                    </div>
                    <span className="font-mono text-xs">{backup.size}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
