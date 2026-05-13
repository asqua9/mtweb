"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Car, Eye, EyeOff, Lock, Mail, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // --- MT9 TECH API BAĞLANTISI EKLENDİ ---
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      // Python sunucumuza (api.py) e-posta ve şifreyi gönderiyoruz
      const response = await fetch("http://localhost:8000/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: email, password: password }),
      });

      const data = await response.json();

      if (response.ok && data.durum === "basarili") {
        // Şifre doğruysa:
        setIsLoading(false);
        // İleride yetki kontrolü için rolü tarayıcıya kaydedebiliriz
        localStorage.setItem("userRole", data.role); 
        // Bizi asıl yönetim paneline yönlendir
        router.push("/dashboard"); 
      } else {
        // Şifre veya e-posta yanlışsa:
        setIsLoading(false);
        alert(data.detail || "Giriş başarısız. Bilgilerinizi kontrol edin.");
      }
    } catch (error) {
      // Python sunucusu (uvicorn) kapalıysa:
      setIsLoading(false);
      alert("Sunucuya bağlanılamadı. Arka planda Python API çalışıyor mu?");
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-sidebar relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent" />
        <div className="relative z-10 flex flex-col justify-between p-12 w-full">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary">
              <Car className="h-7 w-7 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-sidebar-foreground">MT9 Tech</h1>
              <p className="text-sm text-sidebar-foreground/60">ALPR Sistemi</p>
            </div>
          </div>

          {/* Center Content */}
          <div className="space-y-6">
            <div className="space-y-2">
              <h2 className="text-4xl font-bold text-sidebar-foreground leading-tight">
                Akıllı Plaka
                <br />
                Tanıma Sistemi
              </h2>
              <p className="text-lg text-sidebar-foreground/60 max-w-md">
                Yapay zeka destekli plaka tanıma teknolojisi ile otopark ve giriş-çıkış yönetimini kolaylaştırın.
              </p>
            </div>

            {/* Features */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/20">
                  <span className="text-primary text-sm font-bold">99%</span>
                </div>
                <span className="text-sidebar-foreground/80">Doğruluk Oranı</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/20">
                  <span className="text-primary text-sm font-bold">0.5s</span>
                </div>
                <span className="text-sidebar-foreground/80">Tanıma Süresi</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/20">
                  <span className="text-primary text-sm font-bold">24/7</span>
                </div>
                <span className="text-sidebar-foreground/80">Kesintisiz İzleme</span>
              </div>
            </div>
          </div>

          {/* Footer */}
          <p className="text-sm text-sidebar-foreground/40">
            © 2026 MT9 Tech. Tüm hakları saklıdır.
          </p>
        </div>

        {/* Decorative Elements */}
        <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute top-1/4 -right-16 h-64 w-64 rounded-full bg-primary/5 blur-2xl" />
      </div>

      {/* Right Side - Login Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-background">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="flex items-center gap-3 mb-8 lg:hidden">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <Car className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-lg font-bold">MT9 Tech</h1>
              <p className="text-xs text-muted-foreground">ALPR Sistemi</p>
            </div>
          </div>

          <Card className="border-0 shadow-none lg:border lg:shadow-sm">
            <CardHeader className="space-y-1 px-0 lg:px-6">
              <CardTitle className="text-2xl font-bold">Giriş Yap</CardTitle>
              <CardDescription>
                Hesabınıza giriş yaparak sisteme erişin
              </CardDescription>
            </CardHeader>
            <CardContent className="px-0 lg:px-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">E-posta</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="murat@mt9.tech"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password">Şifre</Label>
                    <a
                      href="#"
                      className="text-sm text-primary hover:underline"
                    >
                      Şifremi Unuttum
                    </a>
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-10 pr-10"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="remember"
                    checked={rememberMe}
                    onCheckedChange={(checked) =>
                      setRememberMe(checked as boolean)
                    }
                  />
                  <Label
                    htmlFor="remember"
                    className="text-sm font-normal cursor-pointer"
                  >
                    Beni hatırla
                  </Label>
                </div>

                <Button
                  type="submit"
                  className="w-full"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <span className="flex items-center gap-2">
                      <svg
                        className="animate-spin h-4 w-4"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                      Giriş yapılıyor...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      Giriş Yap
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  )}
                </Button>
              </form>

            </CardContent>
          </Card>

          <p className="mt-8 text-center text-xs text-muted-foreground lg:hidden">
            © 2026 MT9 Tech. Tüm hakları saklıdır.
          </p>
        </div>
      </div>
    </div>
  );
}
