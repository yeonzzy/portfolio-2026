/*
 * 원본 로고 레지스트리 — 단색 simple-icons 대신 직접 그린 로고와 그 타일 바탕색.
 *
 * 로고 추가 방법:
 *   1) 이 폴더에 `XxxLogo.tsx` 컴포넌트를 만든다 (svg 하나를 돌려주는 함수)
 *   2) 아래 skillLogos에 { Logo, background } 한 줄을 추가한다
 *   3) lib/skills.ts의 해당 스킬에 `logo: "키"`를 넣는다
 * background를 비우면 흰 바탕 + 테두리 타일이 된다.
 */
import type { ComponentType } from "react";
import { CssLogo } from "./CssLogo";
import { FigmaLogo } from "./FigmaLogo";
import { JavascriptLogo, TypescriptLogo } from "./LetterLogo";
import { NexacroLogo } from "./NexacroLogo";
import { ScssLogo } from "./ScssLogo";
import { ThymeleafLogo } from "./ThymeleafLogo";
import { VscodeLogo } from "./VscodeLogo";
import { VueLogo } from "./VueLogo";
import { VuetifyLogo } from "./VuetifyLogo";

export type SkillLogoEntry = { Logo: ComponentType; background?: string };

export const skillLogos = {
  figma: { Logo: FigmaLogo, background: "#000000" },
  nexacro: { Logo: NexacroLogo, background: "#000000" },
  thymeleaf: { Logo: ThymeleafLogo, background: "#005F0F" },
  javascript: { Logo: JavascriptLogo, background: "#F7DF1E" },
  typescript: { Logo: TypescriptLogo, background: "#007ACC" },
  css: { Logo: CssLogo, background: "#1572B6" },
  scss: { Logo: ScssLogo, background: "#CF649A" },
  vue: { Logo: VueLogo, background: "#41B883" },
  vuetify: { Logo: VuetifyLogo, background: "#1867C0" },
  vscode: { Logo: VscodeLogo, background: "#007ACC" },
} satisfies Record<string, SkillLogoEntry>;

export type SkillLogoName = keyof typeof skillLogos;
