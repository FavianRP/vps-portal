export interface ManagedPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  popular?: boolean;
}

export interface UnmanagedPlan {
  id: string;
  name: string;
  vcpu: string;
  ram: string;
  storage: string;
  price: string;
  popular?: boolean;
}

export const managedPlans: ManagedPlan[] = [
  {
    id: "web-starter",
    name: "Web Starter",
    price: "Rp 40.000 - Rp 65.000",
    period: "/bln",
    description: "Cocok untuk profil bisnis, portofolio, atau landing page ringan.",
    features: ["Landing Page Ready", "Free SSL Certificate", "Cloudflare CDN & Protection", "Backup Mingguan"],
  },
  {
    id: "web-bisnis",
    name: "Web Bisnis & App",
    price: "Rp 95.000 - Rp 150.000",
    period: "/bln",
    description: "Performa optimal untuk aplikasi web dinamis dan database terisolasi.",
    features: ["WordPress / Laravel / Node.js", "Dedicated Database", "Cloudflare Tunnel / Proxy", "Backup Harian Otomatis"],
    popular: true,
  },
  {
    id: "game-voice",
    name: "Game & Voice Server",
    price: "Mulai Rp 60.000 - Rp 180.000",
    period: "/bln",
    description: "Latensi rendah untuk komunitas gaming dan bot otomatisasi 24/7.",
    features: ["Minecraft Server", "Bot Discord Hosting", "High-Speed SSD Storage", "DDoS Mitigation"],
  },
  {
    id: "custom-setup",
    name: "Custom Setup & Migrasi",
    price: "Mulai Rp 35.000 - Rp 150.000",
    period: "Sekali Bayar",
    description: "Bantuan konfigurasi server, deployment, atau pemindahan layanan lama.",
    features: ["Setup Nginx / Docker / PM2", "Konfigurasi Cloudflare Tunnel", "Migrasi Database & File", "Zero-Downtime Assistance"],
  },
];

export const unmanagedPlans: UnmanagedPlan[] = [
  {
    id: "vps-nano",
    name: "VPS Nano",
    vcpu: "1 vCPU",
    ram: "1 GB RAM",
    storage: "15 GB SSD",
    price: "Rp 20.000",
  },
  {
    id: "vps-basic",
    name: "VPS Basic",
    vcpu: "1 vCPU",
    ram: "2 GB RAM",
    storage: "25 GB SSD",
    price: "Rp 38.000",
  },
  {
    id: "vps-standard",
    name: "VPS Standard",
    vcpu: "2 vCPU",
    ram: "4 GB RAM",
    storage: "40 GB SSD",
    price: "Rp 70.000",
    popular: true,
  },
  {
    id: "vps-pro",
    name: "VPS Pro",
    vcpu: "4 vCPU",
    ram: "8 GB RAM",
    storage: "80 GB SSD",
    price: "Rp 135.000",
  },
];
