"use client";

import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";

interface Props {
  onOpenForm: () => void;
}

export default function LaptopCustom({ onOpenForm }: Props) {
  return (
    <section id="promo" className="py-16 px-4 relative">
      <div className="absolute inset-0 bg-transparent" />

      <div className="relative max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#ff6b35]/10 border border-[#ff6b35]/30 text-[#ff6b35] text-xs font-semibold tracking-widest uppercase mb-5">
            <Sparkles size={14} />
            Акция
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-[#00d4ff] to-[#ff6b35] bg-clip-text text-transparent">
              Ваш ноутбук заговорит по-русски
            </span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Маркировка клавиатуры и деликатная гравировка корпуса — аккуратно, без разборки и «кустарщины».
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-6 lg:gap-8 items-center max-w-5xl mx-auto">
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 bg-[#1a1025]">
            <Image
              src="/images/laptop-keyboard-before.jpg"
              alt="Клавиатура ноутбука до маркировки"
              fill
              sizes="(max-width: 1024px) 100vw, 420px"
              className="object-cover"
            />
          </div>

          <div className="text-center lg:px-4 py-2">
            <div className="text-sm text-gray-500 tracking-[0.2em] uppercase mb-2">
              Было
            </div>
            <div className="text-2xl font-bold text-gray-300 tracking-wider mb-1">
              QWERTY
            </div>
            <div className="text-[#00d4ff] text-2xl mb-1">↓</div>
            <div className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-[#00d4ff] to-[#ff6b35] bg-clip-text text-transparent tracking-wider mb-4">
              ЙЦУКЕН
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-5 max-w-[260px] mx-auto">
              Русские буквы появятся прямо на клавишах. Латиница останется — печатать станет удобнее с первого дня.
            </p>
            <div className="text-2xl font-bold text-[#ff6b35] mb-5">от 2000 ₽</div>
            <button
              onClick={onOpenForm}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#00d4ff] to-[#ff6b35] text-white font-medium hover:opacity-90 transition-opacity"
            >
              Записаться на акцию
              <ArrowRight size={16} />
            </button>
          </div>

          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 bg-[#1a1025]">
            <Image
              src="/images/laptop-keyboard-after.jpg"
              alt="Клавиатура ноутбука с русскими буквами"
              fill
              sizes="(max-width: 1024px) 100vw, 420px"
              className="object-cover"
            />
          </div>
        </div>

        <div className="mt-12 max-w-5xl mx-auto bg-[#161825] border border-white/5 rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col lg:flex-row gap-8 items-center">
            <div className="flex-1">
              <h3 className="text-white font-bold text-xl sm:text-2xl mb-3">
                И гравировка на корпусе в придачу
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Логотип, надпись или авторский узор на крышке MacBook и других ноутбуков. Матовый эффект без сколов и краски — выглядит так, будто было с завода.
              </p>
            </div>
            <div className="flex-1 w-full min-w-0">
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-white/10 bg-[#1a1025]">
                  <Image
                    src="/images/laptop-lid-before.png"
                    alt="Крышка ноутбука до гравировки"
                    fill
                    sizes="(max-width: 1024px) 50vw, 300px"
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-white/10 bg-[#1a1025]">
                  <Image
                    src="/images/laptop-lid-after.png"
                    alt="Крышка ноутбука с гравировкой"
                    fill
                    sizes="(max-width: 1024px) 50vw, 300px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
