"use client";

import React, { useMemo, useState } from "react";
import { ArrowRight, ChevronDown, Mail } from "lucide-react";

const LANG = {
  zh: {
    brand: "Haenware",
    nav: { product: "产品", about: "关于", contact: "联系" },
    hero: {
      eyebrow: "Structural Training Systems for Golf",
      title1: "把复杂挥杆",
      title2: "变成可训练的结构",
      desc:
        "Haenware 以结构逻辑重构高尔夫训练路径。从地面旋转承载到挥杆路径控制，建立更清晰、稳定、可复盘的练习系统。",
      ctaPrimary: "查看 HaenTorque™",
      ctaSecondary: "联系咨询",
    },
    product: {
      label: "核心产品",
      name: "HaenTorque™",
      desc:
        "一款用于训练地面力量传递、下肢顺序与旋转稳定性的结构型训练设备。适用于希望建立更稳定支撑、提升身体发力逻辑的球员与教练体系。",
      priceLabel: "价格",
      priceNote: "初步定价，可后续调整；运费与税费将在邮件确认。",
      request: "Request to Purchase",
      specsTitle: "临时规格",
      specs: ["成对售卖", "旋转承载训练用途", "结构反馈型平台", "适用于个人训练与教学场景"],
    },
    about: {
      title: "关于 Haenware",
      desc:
        "Haenware 不只是制造训练器材，而是在建立一套更可解释、更可复制的高尔夫训练语言。我们的目标不是替代教练，而是帮助训练过程拥有更稳定的结构路径。",
    },
    contact: {
      title: "联系",
      email: "haenware@gmail.com",
      note: "后续可升级为 @haenware.com 企业邮箱。",
    },
    purchase: {
      title: "购买请求",
      fields: { name: "姓名", email: "邮箱", country: "国家 / 地区", quantity: "数量", note: "备注（可选）" },
      submit: "发送购买请求",
      close: "关闭",
    },
    footer: "© 2026 Haenware",
  },
  en: {
    brand: "Haenware",
    nav: { product: "Product", about: "About", contact: "Contact" },
    hero: {
      eyebrow: "Structural Training Systems for Golf",
      title1: "Turn swing complexity",
      title2: "into trainable structure",
      desc:
        "Haenware rethinks golf training through structural logic. From ground rotation load to swing-path control, we build systems that are clearer, more stable, and easier to review over time.",
      ctaPrimary: "View HaenTorque™",
      ctaSecondary: "Contact",
    },
    product: {
      label: "Core Product",
      name: "HaenTorque™",
      desc:
        "A structural training device designed to improve ground force transfer, lower-body sequencing, and rotational stability. Built for players and coaches seeking a more consistent foundation in the golf swing.",
      priceLabel: "Price",
      priceNote: "Intro pricing; subject to change. Shipping and taxes confirmed by email.",
      request: "Request to Purchase",
      specsTitle: "Temporary Specs",
      specs: ["Sold as a pair", "Built for rotational load-bearing training", "Structured feedback platform", "Suitable for individual and coaching use"],
    },
    about: {
      title: "About Haenware",
      desc:
        "Haenware is not only building training devices, but a more explainable and repeatable language for golf training. Our goal is not to replace coaches, but to support a more stable structural pathway in practice.",
    },
    contact: {
      title: "Contact",
      email: "haenware@gmail.com",
      note: "This can later be upgraded to a @haenware.com company email.",
    },
    purchase: {
      title: "Purchase Request",
      fields: { name: "Name", email: "Email", country: "Country / Region", quantity: "Quantity", note: "Notes (optional)" },
      submit: "Send purchase request",
      close: "Close",
    },
    footer: "© 2026 Haenware",
  },
} as const;

function SectionTitle({ label, title }: { label?: string; title: string }) {
  return (
    <div className="mb-6">
      {label ? <div className="mb-3 text-xs uppercase tracking-[0.24em] text-black/45">{label}</div> : null}
      <h2 className="text-3xl font-semibold tracking-tight text-black sm:text-4xl">{title}</h2>
    </div>
  );
}

export default function Home() {
  const [lang, setLang] = useState<"zh" | "en">("en");
  const [open, setOpen] = useState(false);
  const t = useMemo(() => LANG[lang], [lang]);

  return (
    <main className="min-h-screen bg-[#f5f5f7] text-black">
      {open ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/30 px-4">
          <div className="w-full max-w-xl rounded-[28px] bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-xs uppercase tracking-[0.2em] text-black/40">Haenware</div>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight">{t.purchase.title}</h3>
              </div>
              <button onClick={() => setOpen(false)} className="rounded-full border border-black/10 px-4 py-2 text-sm text-black/70 hover:bg-black/[0.03]">
                {t.purchase.close}
              </button>
            </div>

            <form
              className="mt-6 grid gap-4"
              onSubmit={(e) => {
                e.preventDefault();
                const form = new FormData(e.currentTarget as HTMLFormElement);
                const name = String(form.get("name") || "");
                const email = String(form.get("email") || "");
                const country = String(form.get("country") || "");
                const quantity = String(form.get("quantity") || "1");
                const note = String(form.get("note") || "");
                const to = "haenware@gmail.com";
                const subject = encodeURIComponent(`Purchase Request: HaenTorque™ (Qty ${quantity})`);
                const body = encodeURIComponent(`Name: ${name}
Email: ${email}
Country/Region: ${country}
Quantity: ${quantity}

Notes: ${note}`);
                window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
              }}
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <input name="name" required placeholder={t.purchase.fields.name} className="rounded-2xl border border-black/10 bg-[#fafafa] px-4 py-3 outline-none placeholder:text-black/35" />
                <input type="email" name="email" required placeholder={t.purchase.fields.email} className="rounded-2xl border border-black/10 bg-[#fafafa] px-4 py-3 outline-none placeholder:text-black/35" />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <input name="country" required placeholder={t.purchase.fields.country} className="rounded-2xl border border-black/10 bg-[#fafafa] px-4 py-3 outline-none placeholder:text-black/35" />
                <input type="number" min={1} defaultValue={1} name="quantity" required placeholder={t.purchase.fields.quantity} className="rounded-2xl border border-black/10 bg-[#fafafa] px-4 py-3 outline-none placeholder:text-black/35" />
              </div>
              <textarea name="note" rows={4} placeholder={t.purchase.fields.note} className="rounded-2xl border border-black/10 bg-[#fafafa] px-4 py-3 outline-none placeholder:text-black/35" />
              <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-full bg-black px-6 py-3 text-sm font-medium text-white hover:bg-black/90">
                {t.purchase.submit}
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      ) : null}

      <header className="sticky top-0 z-40 border-b border-black/5 bg-[#f5f5f7]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="text-lg font-semibold tracking-tight">{t.brand}</div>
          <nav className="hidden items-center gap-8 text-sm text-black/65 md:flex">
            <a href="#product" className="hover:text-black">{t.nav.product}</a>
            <a href="#about" className="hover:text-black">{t.nav.about}</a>
            <a href="#contact" className="hover:text-black">{t.nav.contact}</a>
          </nav>
          <button onClick={() => setLang((v) => (v === "en" ? "zh" : "en"))} className="rounded-full border border-black/10 px-4 py-2 text-sm text-black/70 hover:bg-black/[0.03]">
            {lang === "en" ? "中文" : "EN"}
          </button>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 pb-20 pt-20 sm:pb-28 sm:pt-28">
        <div className="max-w-4xl">
          <div className="mb-6 text-xs uppercase tracking-[0.26em] text-black/45">{t.hero.eyebrow}</div>
          <h1 className="text-5xl font-semibold tracking-tight sm:text-7xl">
            <span className="block">{t.hero.title1}</span>
            <span className="mt-2 block text-black/70">{t.hero.title2}</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-black/62">{t.hero.desc}</p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a href="#product" className="inline-flex items-center justify-center gap-2 rounded-full bg-black px-6 py-3 text-sm font-medium text-white hover:bg-black/90">
              {t.hero.ctaPrimary}
              <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#contact" className="inline-flex items-center justify-center rounded-full border border-black/10 px-6 py-3 text-sm font-medium text-black/70 hover:bg-black/[0.03]">
              {t.hero.ctaSecondary}
            </a>
          </div>
        </div>
      </section>

      <section id="product" className="mx-auto max-w-6xl px-6 pb-8 sm:pb-12">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[36px] bg-white p-8 shadow-[0_10px_40px_rgba(0,0,0,0.04)] sm:p-10">
            <SectionTitle label={t.product.label} title={t.product.name} />
            <div className="rounded-[28px] border border-black/5 bg-[#fbfbfc] p-8">
              <div className="mb-4 text-sm text-black/45">Product visual placeholder</div>
              <div className="grid h-[260px] place-items-center rounded-[24px] bg-gradient-to-b from-white to-[#f0f0f2]">
                <div className="flex items-center gap-8">
                  <div className="h-24 w-24 rounded-full border border-black/10 bg-white shadow-sm" />
                  <ChevronDown className="h-6 w-6 -rotate-90 text-black/25" />
                  <div className="h-24 w-24 rounded-full border border-black/10 bg-white shadow-sm" />
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-[36px] bg-white p-8 shadow-[0_10px_40px_rgba(0,0,0,0.04)] sm:p-10">
            <p className="text-base leading-8 text-black/68">{t.product.desc}</p>
            <div className="mt-8 rounded-[28px] bg-[#f5f5f7] p-6">
              <div className="text-xs uppercase tracking-[0.24em] text-black/45">{t.product.priceLabel}</div>
              <div className="mt-2 text-3xl font-semibold tracking-tight">$299 USD</div>
              <div className="mt-2 text-sm leading-6 text-black/52">{t.product.priceNote}</div>
              <button onClick={() => setOpen(true)} className="mt-6 inline-flex items-center gap-2 rounded-full bg-black px-6 py-3 text-sm font-medium text-white hover:bg-black/90">
                {t.product.request}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-8">
              <div className="mb-4 text-sm font-medium text-black/70">{t.product.specsTitle}</div>
              <div className="space-y-3">
                {t.product.specs.map((item) => (
                  <div key={item} className="rounded-2xl border border-black/8 px-4 py-3 text-sm text-black/68">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
        <div className="rounded-[36px] bg-white p-8 shadow-[0_10px_40px_rgba(0,0,0,0.04)] sm:p-10">
          <SectionTitle title={t.about.title} />
          <p className="max-w-4xl text-lg leading-8 text-black/62">{t.about.desc}</p>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-6 pb-20 sm:pb-28">
        <div className="rounded-[36px] bg-white p-8 shadow-[0_10px_40px_rgba(0,0,0,0.04)] sm:p-10">
          <SectionTitle title={t.contact.title} />
          <div className="flex items-center gap-3 text-lg text-black/70">
            <Mail className="h-5 w-5" />
            <span>{t.contact.email}</span>
          </div>
          <p className="mt-4 text-sm text-black/48">{t.contact.note}</p>
        </div>
      </section>

      <footer className="pb-10 text-center text-sm text-black/40">{t.footer}</footer>
    </main>
  );
}
