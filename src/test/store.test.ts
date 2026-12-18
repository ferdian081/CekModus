import { beforeEach, describe, expect, it } from "vitest";

import { DEMO_ADMIN, DEMO_CLIENT } from "@/data/constants";
import { validateReport, type ReportForm } from "@/lib/report-form";
import { addReport, getCurrentUser, login, logout, resetDemoData } from "@/store/store";

const VALID: ReportForm = {
  title: "Diminta kode OTP",
  type: "Permintaan OTP",
  platform: "WhatsApp",
  incidentDate: "2026-12-01",
  chronology: "Seseorang mengaku petugas bank dan meminta kode OTP saya.",
  loss: "",
  hasScreenshot: false,
};

describe("demo sign-in", () => {
  beforeEach(() => {
    logout();
    resetDemoData();
  });

  it("signs the admin demo account in as admin", () => {
    const result = login(DEMO_ADMIN.email, DEMO_ADMIN.password);
    expect(result.ok && result.user.role).toBe("admin");
    expect(getCurrentUser()?.role).toBe("admin");
  });

  it("signs the client demo account in as client", () => {
    const result = login(DEMO_CLIENT.email, DEMO_CLIENT.password);
    expect(result.ok && result.user.role).toBe("client");
  });

  it("rejects a wrong password and keeps the visitor signed out", () => {
    expect(login(DEMO_CLIENT.email, "salah").ok).toBe(false);
    expect(getCurrentUser()).toBeNull();
  });

  it("signs out", () => {
    login(DEMO_CLIENT.email, DEMO_CLIENT.password);
    logout();
    expect(getCurrentUser()).toBeNull();
  });
});

describe("reports", () => {
  it("saves a new report in the browser as waiting for verification", () => {
    const report = addReport({
      userId: "u-03",
      title: VALID.title,
      type: VALID.type,
      platform: VALID.platform,
      incidentDate: VALID.incidentDate,
      chronology: VALID.chronology,
      loss: null,
      hasScreenshot: false,
    });
    expect(report.status).toBe("menunggu");
    expect(window.localStorage.getItem("cekmodus:data")).toContain(report.id);
  });

  it("accepts a complete report", () => {
    expect(validateReport(VALID, "2026-12-18")).toEqual({});
  });

  it("rejects a short title, a short chronology and a future date", () => {
    const errors = validateReport(
      { ...VALID, title: "OTP", chronology: "Singkat", incidentDate: "2026-12-19" },
      "2026-12-18",
    );
    expect(Object.keys(errors).sort()).toEqual(["chronology", "incidentDate", "title"]);
  });

  it("rejects a loss that is not a plain number", () => {
    expect(validateReport({ ...VALID, loss: "500.000" }, "2026-12-18").loss).toBeDefined();
  });
});
