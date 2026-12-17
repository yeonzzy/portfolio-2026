"use client";

/*
 * 04 사내 디자인 시스템 : 토큰 하나를 바꾸면 UI 전체가 바뀌는 데모.
 * Primary 색을 고르면 --primary 토큰(100 ~ 900)만 교체하고, 라이트 · 다크는 .dark 클래스만 토글한다.
 * 상단 로고(SiteHeader)와 아래 미리보기가 같은 토큰을 읽으므로 함께 바뀐다.
 * 페이지를 벗어나면 원래 값으로 되돌린다. 색 값은 tailwind preset 의 palette 값과 같다(임의 값, 브랜드 색 아님).
 */
import { useEffect, useState } from "react";
import { MdOutlineRestartAlt } from "react-icons/md";

const STEPS = [100, 200, 300, 400, 500, 600, 700, 800, 900] as const;

const PALETTES: {
  id: string;
  label: string;
  scale: string[];
  darkMain?: string;
}[] = [
  // default : 검정(되돌리기 기준, 목록에는 노출하지 않음). 다크에서는 흰색이 기본색이라 버튼 글자색도 함께 뒤집는다
  {
    id: "default",
    label: "기본",
    scale: [
      "#f2f3f5",
      "#e1e3e8",
      "#c4c8d0",
      "#9aa0ad",
      "#212121",
      "#1a1a1a",
      "#141414",
      "#0d0d0d",
      "#000000",
    ],
    darkMain: "#ffffff",
  },
  {
    id: "blue",
    label: "Blue",
    scale: [
      "#cfe2ff",
      "#9ec5fe",
      "#6ea8fe",
      "#3d8bfd",
      "#0d6efd",
      "#0a58ca",
      "#084298",
      "#052c65",
      "#031633",
    ],
  },
  {
    id: "green",
    label: "Green",
    scale: [
      "#dbefdc",
      "#b7dfb9",
      "#94cf96",
      "#70bf73",
      "#4caf50",
      "#3d8c40",
      "#2e6930",
      "#1e4620",
      "#0f2310",
    ],
  },
  {
    id: "orange",
    label: "Orange",
    scale: [
      "#fee8cc",
      "#fdd199",
      "#fdba66",
      "#fca333",
      "#fb8c00",
      "#c97000",
      "#975400",
      "#643800",
      "#321c00",
    ],
  },
  {
    id: "purple",
    label: "Purple",
    scale: [
      "#e2d9f3",
      "#c5b3e6",
      "#a98eda",
      "#8c68cd",
      "#6f42c1",
      "#59359a",
      "#432874",
      "#2d1a4f",
      "#160d27",
    ],
  },
  {
    id: "red",
    label: "Red",
    scale: [
      "#ffdcdc",
      "#ffbaba",
      "#ff9797",
      "#ff7575",
      "#ff5252",
      "#cc4242",
      "#993131",
      "#662121",
      "#331010",
    ],
  },
  {
    id: "teal",
    label: "Teal",
    scale: [
      "#d2f4ea",
      "#a6e9d5",
      "#79dfc1",
      "#4dd4ac",
      "#20c997",
      "#1aa179",
      "#13795b",
      "#0d503c",
      "#06281e",
    ],
  },
  {
    id: "pink",
    label: "Pink",
    scale: [
      "#f7d6e6",
      "#efadce",
      "#e685b5",
      "#de5c9d",
      "#d63384",
      "#ab296a",
      "#801f4f",
      "#561435",
      "#2b0a1a",
    ],
  },
];

const rgb = (hex: string) =>
  [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(" ");

const ROOT_VARS = [
  "--primary",
  "--primary-foreground",
  "--brand-logo",
  ...STEPS.map((s) => `--primary-${s}`),
];

export function TokenPlayground() {
  const [paletteId, setPaletteId] = useState("default");
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const p = PALETTES.find((x) => x.id === paletteId)!;
    const main = dark ? (p.darkMain ?? p.scale[3]) : p.scale[4];
    STEPS.forEach((st, i) =>
      root.style.setProperty(`--primary-${st}`, rgb(p.scale[i])),
    );
    root.style.setProperty("--primary", rgb(main));
    root.style.setProperty("--brand-logo", "var(--primary)");
    // 다크의 기본(흰색) 버튼은 글자를 어둡게
    if (dark && p.darkMain)
      root.style.setProperty("--primary-foreground", "33 33 33");
    else root.style.removeProperty("--primary-foreground");
  }, [paletteId, dark]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  // 페이지를 떠나면 원래대로
  useEffect(() => {
    const root = document.documentElement;
    return () => {
      ROOT_VARS.forEach((v) => root.style.removeProperty(v));
      root.classList.remove("dark"); // 사이트 기본 테마는 라이트
    };
  }, []);

  const selected = PALETTES.find((p) => p.id === paletteId)!;

  return (
    <figure className="my-24 space-y-16 rounded-12 border border-border bg-muted/30 p-16 md:p-24">
      <div className="grid gap-12 md:grid-cols-[1fr_auto]">
        <div className="rounded-12 border border-border bg-background p-16">
          <div className="flex items-center justify-between">
            <p className="font-body-lg-semibold text-foreground">
              Primary 색상
            </p>
            <button
              type="button"
              onClick={() => {
                setPaletteId("default");
                setDark(false);
              }}
              className="flex cursor-pointer items-center gap-4 font-body-sm-medium text-constant-base-800 hover:text-foreground"
            >
              <MdOutlineRestartAlt size={18} aria-hidden />
              원래대로
            </button>
          </div>
          <div
            className="mt-12 flex flex-wrap items-start gap-12"
            role="radiogroup"
            aria-label="Primary 색상"
          >
            {PALETTES.filter((p) => p.id !== "default").map((p) => {
              const active = p.id === paletteId;
              const bg = p.scale[4];
              return (
                <button
                  key={p.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setPaletteId(p.id)}
                  className="group flex cursor-pointer flex-col items-center gap-4"
                >
                  <span
                    className={`block size-32 rounded-full border-2 transition ${
                      active
                        ? "border-foreground ring-2 ring-background ring-offset-2 ring-offset-foreground"
                        : "border-transparent"
                    }`}
                    style={{ background: bg }}
                  />
                  <span className="font-body-xs-medium text-constant-base-800">
                    {p.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-12 border border-border bg-background p-16">
          <p className="font-body-lg-semibold text-foreground">테마</p>
          <div
            className="mt-12 inline-flex rounded-8 border border-border p-2"
            role="radiogroup"
            aria-label="테마"
          >
            {[
              { v: false, l: "Light" },
              { v: true, l: "Dark" },
            ].map((o) => (
              <button
                key={o.l}
                type="button"
                role="radio"
                aria-checked={dark === o.v}
                onClick={() => setDark(o.v)}
                className={`cursor-pointer rounded-6 px-16 py-6 font-body-sm-semibold transition ${
                  dark === o.v
                    ? "bg-primary text-primary-foreground"
                    : "text-constant-base-800"
                }`}
              >
                {o.l}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-12 border border-border bg-background p-16 md:p-20">
        <p className="font-body-lg-semibold text-foreground">미리보기</p>
        <p className="mt-4 font-body-sm-medium text-constant-base-800">
          상단의 로고도 같은 토큰을 읽기 때문에 함께 바뀝니다.
        </p>
        <div className="mt-16 flex flex-wrap items-center gap-12">
          <button
            type="button"
            className="rounded-8 bg-primary px-16 py-8 font-body-md-semibold text-primary-foreground"
          >
            Primary 버튼
          </button>
          <button
            type="button"
            className="rounded-8 border border-primary px-16 py-8 font-body-md-semibold text-primary"
          >
            Outline 버튼
          </button>
          <span className="rounded-6 bg-primary-100 px-8 py-4 font-body-sm-semibold text-primary-700">
            Badge
          </span>
        </div>
        <div className="mt-16 h-8 overflow-hidden rounded-full bg-primary-100">
          <div className="h-full w-2/3 rounded-full bg-primary" />
        </div>
        <div className="mt-16 flex overflow-hidden rounded-8">
          {STEPS.map((s) => (
            <div key={s} className="flex-1">
              <div
                className="h-24"
                style={{ background: `rgb(var(--primary-${s}))` }}
              />
              <p className="bg-background py-4 text-center font-body-xs-medium text-constant-base-800">
                {s}
              </p>
            </div>
          ))}
        </div>
      </div>

      <pre className="overflow-x-auto rounded-8 bg-constant-base-100 px-12 py-8 font-mono text-[12px] leading-[18px] text-constant-base-800">
        {`${dark ? ".dark" : ":root"} {\n  --primary: ${dark ? (selected.darkMain ?? selected.scale[3]) : selected.scale[4]};  /* ${selected.label} ${dark ? 400 : 500} */\n}`}
      </pre>
    </figure>
  );
}
