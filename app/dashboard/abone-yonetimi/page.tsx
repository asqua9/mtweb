"use client";

import { useState, useEffect } from "react";
import {
  Plus,
  Search,
  MoreHorizontal,
  Pencil,
  Trash2,
  Phone,
  User,
  Car,
  Calendar,
  X,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface Subscriber {
  id: string;
  plate: string;
  ownerName: string;
  phone: string;
  note: string;
  createdAt: string;
  status: "active" | "inactive";
}

export default function SubscriberManagementPage() {
  // Başlangıçta boş liste (Veriler artık API'den gelecek)
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedSubscriber, setSelectedSubscriber] = useState<Subscriber | null>(null);
  
  const [formData, setFormData] = useState({
    plate: "",
    ownerName: "",
    phone: "",
    note: "",
  });

  // ==========================================
  //           PYTHON API BAĞLANTILARI
  // ==========================================
  const API_URL = "http://localhost:8000/api";

  // 1. Veritabanından Aboneleri Çek
  const fetchSubscribers = async () => {
    try {
      const res = await fetch(`${API_URL}/aboneler`);
      const data = await res.json();
      if (data.durum === "basarili") {
        const formatliVeri = data.veri.map((item: any) => ({
          id: item.id?.toString() || item.plate, 
          plate: item.plate,
          ownerName: item.name || "",
          phone: item.phone || "",
          note: item.note || "",
          createdAt: new Date().toISOString().split("T")[0], // DB'de tarih yoksa bugünü baz al
          status: "active", // DB'de pasif/aktif ayarı yoksa varsayılan aktif
        }));
        setSubscribers(formatliVeri);
      }
    } catch (error) {
      console.error("Aboneler çekilemedi:", error);
    }
  };

  // Sayfa yüklendiğinde verileri getir
  useEffect(() => {
    fetchSubscribers();
  }, []);

  // 2. Veritabanına Yeni Abone Ekle
  const handleAddSubscriber = async () => {
    try {
      const res = await fetch(`${API_URL}/aboneler`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          plate: formData.plate,
          name: formData.ownerName,
          phone: formData.phone,
          note: formData.note
        }),
      });
      const data = await res.json();

      if (res.ok && data.durum === "basarili") {
        fetchSubscribers(); // Listeyi yenile
        setFormData({ plate: "", ownerName: "", phone: "", note: "" });
        setIsAddDialogOpen(false);
      } else {
        alert(data.detail || "Kayıt eklenirken bir hata oluştu.");
      }
    } catch (error) {
      alert("Sunucuya bağlanılamadı! Python API çalışıyor mu?");
    }
  };

  // 3. Veritabanından Abone Sil
  const handleDeleteSubscriber = async () => {
    if (!selectedSubscriber) return;
    try {
      const res = await fetch(`${API_URL}/aboneler/${selectedSubscriber.plate}`, {
        method: "DELETE",
      });
      const data = await res.json();
      
      if (res.ok && data.durum === "basarili") {
        fetchSubscribers(); // Listeyi yenile
        setIsDeleteDialogOpen(false);
        setSelectedSubscriber(null);
      } else {
        alert("Silme işlemi başarısız.");
      }
    } catch (error) {
      alert("Sunucuya bağlanılamadı!");
    }
  };

  // Not: Düzenleme işlemi (PUT) için API'de henüz bir uç nokta yok.
  // Şimdilik sadece arayüzde güncellenmiş gibi gösteriyor.
  const handleEditSubscriber = () => {
    if (!selectedSubscriber) return;
    setSubscribers(
      subscribers.map((sub) =>
        sub.id === selectedSubscriber.id ? { ...sub, ...formData } : sub
      )
    );
    setFormData({ plate: "", ownerName: "", phone: "", note: "" });
    setIsEditDialogOpen(false);
    setSelectedSubscriber(null);
  };

  // ==========================================
  //           ARAMA VE DİYALOGLAR
  // ==========================================

  const filteredSubscribers = subscribers.filter(
    (sub) =>
      sub.plate.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sub.ownerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sub.phone.includes(searchQuery)
  );

  const openEditDialog = (subscriber: Subscriber) => {
    setSelectedSubscriber(subscriber);
    setFormData({
      plate: subscriber.plate,
      ownerName: subscriber.ownerName,
      phone: subscriber.phone,
      note: subscriber.note,
    });
    setIsEditDialogOpen(true);
  };

  const openDeleteDialog = (subscriber: Subscriber) => {
    setSelectedSubscriber(subscriber);
    setIsDeleteDialogOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">
            Abone Yönetimi
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Sistemdeki aboneleri görüntüleyin ve yönetin
          </p>
        </div>
        <Button onClick={() => setIsAddDialogOpen(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Yeni Abone Ekle
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <User className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Toplam Abone</p>
                <p className="text-2xl font-bold">{subscribers.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-success/10">
                <Car className="h-6 w-6 text-success" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Aktif Aboneler</p>
                <p className="text-2xl font-bold">
                  {subscribers.filter((s) => s.status === "active").length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-warning/10">
                <Calendar className="h-6 w-6 text-warning" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Sistem Bağlantısı</p>
                <p className="text-2xl font-bold text-success text-sm mt-2">Aktif</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Table */}
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <CardTitle>Abone Listesi</CardTitle>
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Plaka veya isim ara..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Plaka
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Araç Sahibi
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider hidden md:table-cell">
                    Telefon
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider hidden lg:table-cell">
                    Not
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider hidden sm:table-cell">
                    Kayıt Tarihi
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Durum
                  </th>
                  <th className="text-right py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    İşlem
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredSubscribers.map((subscriber) => (
                  <tr
                    key={subscriber.id}
                    className="border-b border-border/50 hover:bg-muted/50 transition-colors"
                  >
                    <td className="py-4 px-4">
                      <span className="font-mono font-medium text-sm">
                        {subscriber.plate}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <span className="text-sm">{subscriber.ownerName}</span>
                    </td>
                    <td className="py-4 px-4 hidden md:table-cell">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Phone className="h-3 w-3" />
                        {subscriber.phone}
                      </div>
                    </td>
                    <td className="py-4 px-4 hidden lg:table-cell">
                      <span className="text-sm text-muted-foreground truncate max-w-[200px] block">
                        {subscriber.note || "-"}
                      </span>
                    </td>
                    <td className="py-4 px-4 hidden sm:table-cell">
                      <span className="text-sm text-muted-foreground">
                        {new Date(subscriber.createdAt).toLocaleDateString(
                          "tr-TR"
                        )}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <Badge
                        variant="secondary"
                        className={
                          subscriber.status === "active"
                            ? "bg-success/10 text-success"
                            : "bg-muted text-muted-foreground"
                        }
                      >
                        {subscriber.status === "active" ? "Aktif" : "Pasif"}
                      </Badge>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem
                            onClick={() => openEditDialog(subscriber)}
                          >
                            <Pencil className="mr-2 h-4 w-4" />
                            Düzenle
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            className="text-destructive"
                            onClick={() => openDeleteDialog(subscriber)}
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Sil
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredSubscribers.length === 0 && (
              <div className="text-center py-12">
                <Car className="h-12 w-12 text-muted-foreground/50 mx-auto mb-4" />
                <p className="text-muted-foreground">
                  Arama sonucu bulunamadı veya hiç abone yok
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Add Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Yeni Abone Ekle</DialogTitle>
            <DialogDescription>
              Sisteme yeni bir abone kaydı oluşturun. Bu araç kameradan geçtiğinde tanınacaktır.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="plate">Plaka</Label>
              <Input
                id="plate"
                placeholder="34 ABC 123"
                value={formData.plate}
                onChange={(e) =>
                  setFormData({ ...formData, plate: e.target.value })
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="ownerName">Araç Sahibi</Label>
              <Input
                id="ownerName"
                placeholder="Ad Soyad"
                value={formData.ownerName}
                onChange={(e) =>
                  setFormData({ ...formData, ownerName: e.target.value })
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Telefon</Label>
              <Input
                id="phone"
                placeholder="+90 5XX XXX XXXX"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="note">Not</Label>
              <Textarea
                id="note"
                placeholder="Ek bilgi..."
                value={formData.note}
                onChange={(e) =>
                  setFormData({ ...formData, note: e.target.value })
                }
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
              İptal
            </Button>
            <Button onClick={handleAddSubscriber}>Kaydet</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Abone Düzenle</DialogTitle>
            <DialogDescription>Abone bilgilerini güncelleyin</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="edit-plate">Plaka</Label>
              <Input
                id="edit-plate"
                value={formData.plate}
                onChange={(e) =>
                  setFormData({ ...formData, plate: e.target.value })
                }
                disabled // Plaka değiştirmek SQL'de birincil anahtar kargaşası yaratır, kilitli tutmak en iyisi
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-ownerName">Araç Sahibi</Label>
              <Input
                id="edit-ownerName"
                value={formData.ownerName}
                onChange={(e) =>
                  setFormData({ ...formData, ownerName: e.target.value })
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-phone">Telefon</Label>
              <Input
                id="edit-phone"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-note">Not</Label>
              <Textarea
                id="edit-note"
                value={formData.note}
                onChange={(e) =>
                  setFormData({ ...formData, note: e.target.value })
                }
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsEditDialogOpen(false)}
            >
              İptal
            </Button>
            <Button onClick={handleEditSubscriber}>Güncelle</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Aboneyi Sil</DialogTitle>
            <DialogDescription>
              Bu işlem geri alınamaz. &quot;{selectedSubscriber?.plate}&quot; plakalı abone
              sistemden kalıcı olarak silinecektir.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsDeleteDialogOpen(false)}
            >
              İptal
            </Button>
            <Button variant="destructive" onClick={handleDeleteSubscriber}>
              <Trash2 className="h-4 w-4 mr-2" />
              Sil
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
