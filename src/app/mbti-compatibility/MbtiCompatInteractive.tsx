"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  axisAnalysis,
  canonicalPairSlug,
  GRADE_META,
  gradeOf,
  MBTI_PROFILES,
  MBTI_TYPES,
  pairIllustration,
  type CompatGrade,
  type MbtiType,
} from "../_lib/mbti-compatibility";
import { MbtiResultStoreBar } from "./MbtiResultStoreBar";

function gradePillClass(grade: CompatGrade): string {
  if (grade === "perfect") return "bg-[#191F28] text-white";
  if (grade === "good") return "bg-[#F2F4F6] text-[#191F28]";
  return "bg-[#F8F9FA] text-[#4E5968] border border-[#E5E8EB]";
}

export function MbtiCompatInteractive({
  initialMe = "ENFP",
  initialPartner = "INFJ",
}: {
  initialMe?: MbtiType;
  initialPartner?: MbtiType;
}) {
  const [me, setMe] = useState<MbtiType>(initialMe);
  const [partner, setPartner] = useState<MbtiType>(initialPartner);

  const grade = gradeOf(me, partner);
  const meta = GRADE_META[grade];
  const axes = axisAnalysis(me, partner);
  const illus = pairIllustration(me, partner);
  const pairSlug = canonicalPairSlug(me, partner);

  return (
    <section
      aria-labelledby="mbti-interactive-heading"
      className="mt-8 rounded-2xl border border-[#E5E8EB] bg-white p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2
          id="mbti-interactive-heading"
          className="font-wantedSans text-xl font-extrabold tracking-tight text-[#191F28]"
        >
          두 유형 궁합 바로 비교하기
        </h2>
        <span className="text-xs font-medium text-[#6B7684]">
          나와 상대의 MBTI를 골라 보세요
        </span>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <p className="mb-2 text-xs font-bold text-[#4E5968]">내 MBTI ({me})</p>
          <div className="grid grid-cols-4 gap-1.5" role="group" aria-label="내 MBTI 선택">
            {MBTI_TYPES.map((type) => {
              const selected = type === me;
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => setMe(type)}
                  aria-pressed={selected}
                  className={`rounded-xl px-2 py-2 text-xs font-bold transition-colors ${
                    selected
                      ? "bg-[#7A4AE2] text-white"
                      : "border border-[#E5E8EB] bg-[#F8F9FA] text-[#333D4B] hover:bg-[#F2F4F6]"
                  }`}
                >
                  {type}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <p className="mb-2 text-xs font-bold text-[#4E5968]">상대 MBTI ({partner})</p>
          <div className="grid grid-cols-4 gap-1.5" role="group" aria-label="상대 MBTI 선택">
            {MBTI_TYPES.map((type) => {
              const selected = type === partner;
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => setPartner(type)}
                  aria-pressed={selected}
                  className={`rounded-xl px-2 py-2 text-xs font-bold transition-colors ${
                    selected
                      ? "bg-[#191F28] text-white"
                      : "border border-[#E5E8EB] bg-[#F8F9FA] text-[#333D4B] hover:bg-[#F2F4F6]"
                  }`}
                >
                  {type}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-[#E5E8EB] bg-[#F8F9FA] p-5">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
          <div className="relative h-36 w-48 shrink-0 overflow-hidden rounded-xl border border-[#E5E8EB] bg-white">
            <Image
              src={illus.url}
              alt={`${me}와 ${partner} MBTI 연애 궁합 일러스트`}
              fill
              sizes="192px"
              className={`object-contain p-2 ${illus.flipped ? "-scale-x-100" : ""}`}
            />
          </div>
          <div className="min-w-0 flex-1 text-center sm:text-left">
            <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
              <span className="font-wantedSans text-xl font-black text-[#191F28]">
                {me} × {partner}
              </span>
              <span
                className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-extrabold ${gradePillClass(grade)}`}
              >
                {meta.label}
              </span>
            </div>
            <p className="mt-1.5 text-sm font-semibold text-[#333D4B]">{meta.description}</p>
            <p className="mt-2 text-xs leading-5 text-[#4E5968]">
              <strong className="text-[#191F28]">{me}</strong>({MBTI_PROFILES[me].title}) ·{" "}
              <strong className="text-[#191F28]">{partner}</strong>({MBTI_PROFILES[partner].title})
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-2 sm:justify-start">
              <Link
                href={`/mbti-compatibility/${pairSlug}`}
                className="inline-flex items-center rounded-xl bg-[#7A4AE2] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#6638CC]"
              >
                {me} × {partner} 상세 해석 보기
              </Link>
              <Link
                href={`/mbti-compatibility/${me.toLowerCase()}`}
                className="inline-flex items-center rounded-xl border border-[#D1D6DB] bg-white px-3.5 py-2.5 text-xs font-bold text-[#191F28] transition-colors hover:bg-[#F2F4F6]"
              >
                {me} 전체 궁합
              </Link>
              {partner !== me ? (
                <Link
                  href={`/mbti-compatibility/${partner.toLowerCase()}`}
                  className="inline-flex items-center rounded-xl border border-[#D1D6DB] bg-white px-3.5 py-2.5 text-xs font-bold text-[#191F28] transition-colors hover:bg-[#F2F4F6]"
                >
                  {partner} 전체 궁합
                </Link>
              ) : null}
            </div>
          </div>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {axes.map((item) => (
            <div
              key={item.axis}
              className="rounded-xl border border-[#E5E8EB] bg-white p-3.5"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[#191F28]">
                  {item.label} 축 · {item.code}
                </span>
                <span className="font-semibold text-[#6B7684]">
                  {item.shared ? "같은 결" : "서로 다른 결"}
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-5 text-[#4E5968]">{item.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-4">
          <MbtiResultStoreBar
            placement="interactive"
            contentKey={`mbti-interactive-${pairSlug}`}
            heading={`${me} × ${partner} 조합, 실제 캠퍼스 소개팅에서 만나볼까요?`}
            description="학교 인증과 같은 학과 제외 설정으로 부담 없이 나와 결이 맞는 대학생을 만나 보세요."
          />
        </div>
      </div>
    </section>
  );
}
