import { describe, expect, it } from "vitest";

import { riskLevel } from "@/data/constants";
import { SEED_RULES } from "@/data/rules";
import { analyzeMessage } from "@/lib/analyzer";

const ids = (text: string) => analyzeMessage(text, SEED_RULES).indicators.map((i) => i.ruleId);

describe("score categories", () => {
  it("uses 0–39 rendah, 40–69 sedang, 70–100 tinggi", () => {
    expect(riskLevel(0)).toBe("rendah");
    expect(riskLevel(39)).toBe("rendah");
    expect(riskLevel(40)).toBe("sedang");
    expect(riskLevel(69)).toBe("sedang");
    expect(riskLevel(70)).toBe("tinggi");
    expect(riskLevel(100)).toBe("tinggi");
  });
});

describe("indicator points", () => {
  const cases: [string, string, number][] = [
    ["r-otp", "Tolong kirimkan kode OTP yang masuk ke HP Anda", 35],
    ["r-transfer", "Silakan transfer ke rekening berikut", 20],
    ["r-hadiah", "Selamat, Anda menang undian berhadiah", 15],
    ["r-admin", "Ada biaya administrasi yang harus dibayar", 15],
    ["r-urgensi", "Lakukan sekarang juga", 10],
    ["r-link", "Klik link berikut: http://bit.ly/abc123", 10],
    ["r-pin", "Mohon sebutkan PIN ATM Anda", 25],
    ["r-investasi", "Investasi dijamin untung tanpa risiko", 20],
    ["r-apk", "Buka file undangan.apk ini", 25],
    ["r-blokir", "Akun Anda akan diblokir", 15],
  ];

  it.each(cases)("%s scores its points once", (ruleId, text, points) => {
    const result = analyzeMessage(text, SEED_RULES);
    const hit = result.indicators.find((i) => i.ruleId === ruleId);
    expect(hit?.points).toBe(points);
  });

  it("counts each indicator category once even when repeated", () => {
    const result = analyzeMessage("Segera! Segera! Sekarang juga, secepatnya, buruan.", SEED_RULES);
    expect(result.score).toBe(10);
  });

  it("caps the total at 100", () => {
    const text =
      "Selamat Anda menang hadiah undian! Segera transfer ke rekening biaya administrasi, kirimkan kode OTP dan sebutkan PIN Anda, lalu instal aplikasi hadiah.apk lewat klik link http://bit.ly/x. Dijamin untung tanpa risiko, kalau tidak akun akan diblokir.";
    const result = analyzeMessage(text, SEED_RULES);
    expect(result.score).toBe(100);
    expect(result.level).toBe("tinggi");
  });
});

describe("legitimate security warnings", () => {
  it("does not treat a warning not to share the OTP as a request for it", () => {
    const result = analyzeMessage("Jangan berikan kode OTP kepada siapa pun.", SEED_RULES);
    expect(result.indicators.map((i) => i.ruleId)).not.toContain("r-otp");
    expect(result.level).toBe("rendah");
  });

  it("ignores statements that the bank never asks for OTP, PIN or password", () => {
    const found = ids(
      "Kode OTP Anda 482913. Pihak bank tidak pernah meminta kode OTP, PIN, atau kata sandi Anda.",
    );
    expect(found).not.toContain("r-otp");
    expect(found).not.toContain("r-pin");
  });

  it("still flags a real request that sits next to a threat", () => {
    const found = ids("Jangan sampai akun Anda diblokir, segera kirim kode OTP ke nomor ini.");
    expect(found).toContain("r-otp");
  });

  it("matches whole words only", () => {
    expect(ids("Saya suka memakai pinset dan kapas.")).not.toContain("r-pin");
  });
});
