"use client";

import React, { useState } from "react";
import {
  Server,
  ShieldCheck,
  HardDrive,
  Cpu,
  MemoryStick,
  Check,
  Terminal,
  Sparkles,
  MessageSquare,
  Layers,
} from "lucide-react";
import { managedPlans, unmanagedPlans } from "@/data/pricing";

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<"all" | "managed" | "unmanaged">("all");

  // Ganti dengan nomor WhatsApp kamu (format 628xxx)
  const WHATSAPP_NUMBER = "6281234567890";

  const handleOrder = (planName: string, price: string) => {
    const text = encodeURIComponent(
      `Halo admin vps-nopal, saya tertarik memesan layanan *${planName}* (${price}) dari promo Early Bird. Apakah slot masih tersedia?`
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-rose-500/30 selection:text-rose-200">
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-rose-500 to-indigo-600 font-bold text-white shadow-lg shadow-rose-500/20">
              <Server className="h-5 w-5" />
            </div>
            <span className="text-lg font-bold tracking-tight">
              vps -<span className="text-rose-400"> nopal</span>
            </span>
          </div>
          <nav className="hidden gap-6 text-sm font-medium text-slate-400 md:flex">
            <a href="#managed" className="transition hover:text-white">
              Managed Hosting
            </a>
            <a href="#unmanaged" className="transition hover:text-white">
              Unmanaged VPS
            </a>
            <a href="#features" className="transition hover:text-white">
              Infrastruktur
            </a>
          </nav>
          <button
            onClick={() => handleOrder("Konsultasi Custom", "Promo Early Bird")}
            className="rounded-lg bg-rose-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-600"
          >
            Hubungi Kami
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-800/60 py-20">
        <div className="pointer-events-none absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-rose-500/10 blur-3xl" />
        <div className="mx-auto max-w-5xl px-6 text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-rose-500/30 bg-rose-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-rose-300">
            <Sparkles className="h-3.5 w-3.5" />
            Promo Early Bird / Launching — Slot Terbatas
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">
            Cloud VPS & Managed Hosting{" "}
            <span className="bg-gradient-to-r from-rose-400 to-indigo-400 bg-clip-text text-transparent">
              Performa Tinggi
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base text-slate-400 sm:text-lg">
            Infrastruktur terisolasi dari <strong className="text-slate-200">vps-nopal</strong> dengan SSD Storage, proteksi jaringan berlapis, dan opsi layanan terima jadi maupun full root access untuk developer.
          </p>

          {/* Filter Tabs */}
          <div className="mt-10 inline-flex rounded-xl border border-slate-800 bg-slate-900/90 p-1">
            {(["all", "managed", "unmanaged"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`rounded-lg px-5 py-2 text-sm font-medium capitalize transition ${
                  activeTab === tab
                    ? "bg-rose-500 text-white shadow"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {tab === "all" ? "Semua Layanan" : tab === "managed" ? "1. Managed" : "2. Unmanaged VPS"}
              </button>
            ))}
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-6xl space-y-24 px-6 py-16">
        {/* Section 1: Managed Services */}
        {(activeTab === "all" || activeTab === "managed") && (
          <section id="managed" className="space-y-8">
            <div className="flex flex-col justify-between gap-2 border-b border-slate-800 pb-4 sm:flex-row sm:items-end">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-rose-400">
                  Kategori 01
                </span>
                <h2 className="text-2xl font-bold sm:text-3xl">
                  Layanan Terima Jadi (Managed)
                </h2>
              </div>
              <p className="text-sm text-slate-400">
                Fokus ke bisnis & aplikasi Anda, urusan server kami yang tangani.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {managedPlans.map((plan) => (
                <div
                  key={plan.id}
                  className={`relative flex flex-col justify-between rounded-2xl border p-6 transition hover:-translate-y-1 ${
                    plan.popular
                      ? "border-rose-500/60 bg-slate-900/90 shadow-xl shadow-rose-500/10"
                      : "border-slate-800 bg-slate-900/40"
                  }`}
                >
                  {plan.popular && (
                    <span className="absolute -top-3 right-4 rounded-full bg-rose-500 px-3 py-0.5 text-xs font-bold text-white">
                      Populer
                    </span>
                  )}
                  <div>
                    <h3 className="text-lg font-bold text-white">{plan.name}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-400">
                      {plan.description}
                    </p>
                    <div className="my-5 border-y border-slate-800/80 py-4">
                      <div className="text-xl font-extrabold text-rose-400">
                        {plan.price}
                      </div>
                      <span className="text-xs text-slate-500">{plan.period}</span>
                    </div>
                    <ul className="space-y-2.5 text-sm text-slate-300">
                      {plan.features.map((feat, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    onClick={() => handleOrder(plan.name, `${plan.price} ${plan.period}`)}
                    className={`mt-6 flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold transition ${
                      plan.popular
                        ? "bg-rose-500 text-white hover:bg-rose-600"
                        : "border border-slate-700 bg-slate-800/70 text-slate-200 hover:border-rose-500/50 hover:text-white"
                    }`}
                  >
                    <MessageSquare className="h-4 w-4" />
                    Pesan Sekarang
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Section 2: Unmanaged VPS */}
        {(activeTab === "all" || activeTab === "unmanaged") && (
          <section id="unmanaged" className="space-y-8">
            <div className="flex flex-col justify-between gap-2 border-b border-slate-800 pb-4 sm:flex-row sm:items-end">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">
                  Kategori 02
                </span>
                <h2 className="text-2xl font-bold sm:text-3xl">
                  Unmanaged VPS (Full Root Access)
                </h2>
              </div>
              <p className="text-sm text-slate-400">
                Kendali penuh via SSH dengan virtualisasi terisolasi & SSD cepat.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {unmanagedPlans.map((vps) => (
                <div
                  key={vps.id}
                  className={`relative flex flex-col justify-between rounded-2xl border p-6 transition hover:-translate-y-1 ${
                    vps.popular
                      ? "border-indigo-500/60 bg-slate-900/90 shadow-xl shadow-indigo-500/10"
                      : "border-slate-800 bg-slate-900/40"
                  }`}
                >
                  {vps.popular && (
                    <span className="absolute -top-3 right-4 rounded-full bg-indigo-500 px-3 py-0.5 text-xs font-bold text-white">
                      Best Value
                    </span>
                  )}
                  <div>
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-bold text-white">{vps.name}</h3>
                      <Terminal className="h-4 w-4 text-slate-500" />
                    </div>

                    <div className="my-5 border-y border-slate-800/80 py-4">
                      <span className="text-2xl font-extrabold text-white">
                        {vps.price}
                      </span>
                      <span className="text-xs text-slate-400">/bln</span>
                    </div>

                    <div className="space-y-3 text-sm text-slate-300">
                      <div className="flex items-center gap-3 rounded-lg bg-slate-950/60 px-3 py-2">
                        <Cpu className="h-4 w-4 text-indigo-400" />
                        <span>{vps.vcpu}</span>
                      </div>
                      <div className="flex items-center gap-3 rounded-lg bg-slate-950/60 px-3 py-2">
                        <MemoryStick className="h-4 w-4 text-indigo-400" />
                        <span>{vps.ram}</span>
                      </div>
                      <div className="flex items-center gap-3 rounded-lg bg-slate-950/60 px-3 py-2">
                        <HardDrive className="h-4 w-4 text-indigo-400" />
                        <span>{vps.storage}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => handleOrder(vps.name, `${vps.price}/bln`)}
                    className={`mt-6 flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold transition ${
                      vps.popular
                        ? "bg-indigo-500 text-white hover:bg-indigo-600"
                        : "border border-slate-700 bg-slate-800/70 text-slate-200 hover:border-indigo-500/50 hover:text-white"
                    }`}
                  >
                    Deploy Instance
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Highlights Banner */}
        <section
          id="features"
          className="grid gap-6 rounded-2xl border border-slate-800 bg-slate-900/50 p-8 sm:grid-cols-2 lg:grid-cols-4"
        >
          <div className="flex items-start gap-3">
            <HardDrive className="h-6 w-6 shrink-0 text-rose-400" />
            <div>
              <h4 className="font-semibold text-white">SSD Storage</h4>
              <p className="mt-1 text-xs text-slate-400">
                I/O tinggi untuk booting dan akses database lebih responsif.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Layers className="h-6 w-6 shrink-0 text-indigo-400" />
            <div>
              <h4 className="font-semibold text-white">Jaringan Terisolasi</h4>
              <p className="mt-1 text-xs text-slate-400">
                Segmentasi container & VM aman dengan routing terproteksi.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <ShieldCheck className="h-6 w-6 shrink-0 text-emerald-400" />
            <div>
              <h4 className="font-semibold text-white">Auto Backup</h4>
              <p className="mt-1 text-xs text-slate-400">
                Snapshot berkala untuk menjaga keamanan data dari kegagalan sistem.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Sparkles className="h-6 w-6 shrink-0 text-amber-400" />
            <div>
              <h4 className="font-semibold text-white">Promo Terbatas</h4>
              <p className="mt-1 text-xs text-slate-400">
                Harga khusus fase Early Bird selama kapasitas node tersedia.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 py-8 text-center text-xs text-slate-500">
        <p>© {new Date().getFullYear()} vps-nopal Infrastructure. All rights reserved.</p>
      </footer>
    </div>
  );
}
