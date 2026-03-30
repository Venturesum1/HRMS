import { useMemo, useRef, useState } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { Download, Eye, FileSignature, Globe, MapPin, Phone, Printer } from "lucide-react";
import webtech99Logo from "@/assets/webtech99-logo.png";

import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";

const todayIso = new Date().toISOString().split("T")[0];

type LetterType = "offer" | "experience";

type OfferForm = {
  salutation: "Mr." | "Ms.";
  fullName: string;
  position: string;
  joiningDate: string;
  workTiming: string;
  salary: string;
  letterDate: string;
};

type ExperienceForm = {
  salutation: "Mr." | "Ms.";
  fullName: string;
  position: string;
  joiningDate: string;
  lastWorkingDate: string;
  letterDate: string;
};

const initialOfferForm: OfferForm = {
  salutation: "Mr.",
  fullName: "",
  position: "",
  joiningDate: "",
  workTiming: "08:00 PM to 05:00 AM",
  salary: "",
  letterDate: todayIso,
};

const initialExperienceForm: ExperienceForm = {
  salutation: "Mr.",
  fullName: "",
  position: "",
  joiningDate: "",
  lastWorkingDate: "",
  letterDate: todayIso,
};

function formatLongDate(value: string) {
  if (!value) return "";
  return new Date(value).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

function getFirstName(fullName: string) {
  return fullName.trim().split(/\s+/)[0] || "Candidate";
}

function numberToWords(input: number): string {
  if (!Number.isFinite(input) || input <= 0) return "Zero";

  const ones = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"];
  const tens = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];

  const twoDigits = (num: number) => {
    if (num < 20) return ones[num];
    return `${tens[Math.floor(num / 10)]}${num % 10 ? `-${ones[num % 10]}` : ""}`;
  };

  const threeDigits = (num: number) => {
    const hundred = Math.floor(num / 100);
    const rest = num % 100;
    if (!hundred) return twoDigits(rest);
    if (!rest) return `${ones[hundred]} Hundred`;
    return `${ones[hundred]} Hundred ${twoDigits(rest)}`;
  };

  const crore = Math.floor(input / 10000000);
  const lakh = Math.floor((input % 10000000) / 100000);
  const thousand = Math.floor((input % 100000) / 1000);
  const remainder = input % 1000;

  const parts = [
    crore ? `${threeDigits(crore)} Crore` : "",
    lakh ? `${threeDigits(lakh)} Lakh` : "",
    thousand ? `${threeDigits(thousand)} Thousand` : "",
    remainder ? threeDigits(remainder) : "",
  ].filter(Boolean);

  return parts.join(" ").trim();
}

function LetterHeadDecor() {
  return null;
}

function LetterFooter() {
  return (
    <div className="mt-auto flex items-end justify-between gap-8 pt-12 text-primary">
      <p className="text-[15px] font-bold">Webtech99 Solutions LLP</p>
      <div className="space-y-2 text-right text-[11px] leading-snug">
        <div className="flex items-center justify-end gap-2">
          <span>+91 88040 00048</span>
          <span className="flex h-5 w-5 items-center justify-center rounded-md bg-accent">
            <Phone size={11} className="text-accent-foreground" />
          </span>
        </div>
        <div className="flex items-center justify-end gap-2">
          <span>HR@WEBTECH99.COM</span>
          <span className="flex h-5 w-5 items-center justify-center rounded-md bg-accent">
            <Globe size={11} className="text-accent-foreground" />
          </span>
        </div>
        <div className="flex items-center justify-end gap-2">
          <span className="max-w-[220px] text-right">Vista Tower, E-302, Industrial Area, Sector 75, Mohali, Punjab 160062</span>
          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-accent">
            <MapPin size={11} className="text-accent-foreground" />
          </span>
        </div>
      </div>
    </div>
  );
}

function OfferLetterPreview({ form, salaryInWords }: { form: OfferForm; salaryInWords: string }) {
  return (
    <div className="letter-document relative mx-auto flex min-h-[1123px] w-full max-w-[794px] flex-col overflow-hidden bg-card px-[76px] pb-[265px] pt-[265px] text-foreground shadow-lg print:min-h-0 print:max-w-none print:shadow-none" style={{ fontFamily: "'Times New Roman', Times, serif" }}>

      <div className="relative z-10 space-y-6 text-[13px] leading-[1.55]">
        <div className="grid grid-cols-[1fr_auto] items-end gap-8">
          <div>
            <p className="mb-3 text-[11px]">To:</p>
            <p className="text-[15px] font-bold leading-tight">{form.fullName || "Candidate Name"}</p>
            <p className="text-[13px] leading-tight">{form.position || "Position"}</p>
          </div>
          <p className="text-[10px] font-semibold">{formatLongDate(form.letterDate) || formatLongDate(todayIso)}</p>
        </div>

        <p className="text-[12px] font-bold">Subject: Employment Offer for the Position of {form.position || "Position"}</p>

        <p className="text-[12px] font-bold">Dear {getFirstName(form.fullName)},</p>

        <p className="text-justify text-[12px] leading-[1.6]">
          We are pleased to extend an offer of employment to you for the position of {form.position || "[Position]"} at Webtech99 Solutions LLP. Based on your experience and interview, We believe you will be a valuable addition to our team.
        </p>

        <p className="text-justify text-[12px] leading-[1.6]">
          This is a Full-time position with a proposed start date of <strong>{formatLongDate(form.joiningDate) || "[Date of Joining]"}</strong>, and your work hours will be from <strong>{form.workTiming || "[Work Timing]"}</strong>, Monday through Friday. You will receive a monthly salary of <strong>Rs. {form.salary ? Number(form.salary).toLocaleString("en-IN") : "[Salary]"}</strong> (Rupees {salaryInWords || "[Salary in Words]"} only) and incentives extra payable as per the company's standard payroll schedule.
        </p>

        <p className="text-justify text-[12px] leading-[1.6]">
          This offer is contingent upon the successful completion of any background checks, reference verification, and your acceptance of the terms outlined in our standard employment agreement and company policies. To confirm your acceptance, please sign and return a copy of this letter.
        </p>

        <p className="text-justify text-[12px] leading-[1.6]">
          We are excited about the possibility of you joining Webtech 99 and contributing to our mission of delivering innovative digital solutions.
        </p>

        <div className="pt-6">
          <p className="text-[12px] font-bold">Regards,</p>
          <p className="mt-2 text-[12px]">HR &amp; Recruitment Team</p>
        </div>
      </div>

      <div className="relative z-10 mt-16">
        <LetterFooter />
      </div>
    </div>
  );
}

function ExperienceLetterPreview({ form }: { form: ExperienceForm }) {
  return (
    <div className="letter-document relative mx-auto flex min-h-[1123px] w-full max-w-[794px] flex-col overflow-hidden bg-card px-[76px] pb-[265px] pt-[265px] text-foreground shadow-lg print:min-h-0 print:max-w-none print:shadow-none" style={{ fontFamily: "'Times New Roman', Times, serif" }}>

      <div className="relative z-10 space-y-6 text-[13px] leading-[1.55]">
        <div className="grid grid-cols-[1fr_auto] items-end gap-8">
          <div>
            <p className="mb-3 text-[11px]">To:</p>
            <p className="text-[15px] font-bold leading-tight">{form.fullName || "Candidate Name"}</p>
            <p className="text-[13px] leading-tight">{form.position || "Position"}</p>
          </div>
          <p className="text-[10px] font-semibold">{formatLongDate(form.letterDate) || formatLongDate(todayIso)}</p>
        </div>

        <h2 className="pt-6 text-center text-[16px] font-extrabold uppercase tracking-tight">CERTIFICATE OF EXPERIENCE</h2>

        <p className="text-[12px] font-bold">Dear {getFirstName(form.fullName)},</p>

        <p className="text-[12px]">To Whom It May Concern,</p>

        <p className="text-justify text-[12px] leading-[1.6]">
          This is to certify that {form.salutation} {form.fullName || "[Full Name]"} was employed at WebTech 99 as a <strong>{form.position || "[Position]"}</strong> from <strong>{formatLongDate(form.joiningDate) || "[Date of Joining]"}</strong> to <strong>{formatLongDate(form.lastWorkingDate) || "[Last Working Date]"}</strong>.
        </p>

        <p className="text-justify text-[12px] leading-[1.6]">
          During their tenure {form.salutation} {form.fullName || "[Full Name]"} was a valued member of our team and contributed positively to various projects. They demonstrated a strong work ethic, professionalism, and excellent teamwork.
        </p>

        <p className="text-[12px]">We wish you the best in your future endeavors.</p>

        <div className="pt-20">
          <p className="text-[12px] font-bold">Regards,</p>
          <p className="mt-2 text-[12px]">HR &amp; Recruitment Team</p>
        </div>
      </div>

      <div className="relative z-10 mt-auto pt-16">
        <LetterFooter />
      </div>
    </div>
  );
}

export default function LetterGenerator() {
  const [letterType, setLetterType] = useState<LetterType>("offer");
  const [showPreview, setShowPreview] = useState(true);
  const [offerForm, setOfferForm] = useState<OfferForm>(initialOfferForm);
  const [experienceForm, setExperienceForm] = useState<ExperienceForm>(initialExperienceForm);
  const printRef = useRef<HTMLDivElement>(null);

  const salaryInWords = useMemo(() => numberToWords(Number(offerForm.salary || 0)), [offerForm.salary]);

  const activeName = letterType === "offer" ? offerForm.fullName : experienceForm.fullName;

  const handlePrint = () => {
    setShowPreview(true);
    requestAnimationFrame(() => window.print());
  };

  const handleDownloadPdf = async () => {
    if (!printRef.current) return;

    // Temporarily force the element to exact A4 pixel dimensions for capture
    const el = printRef.current;
    const originalStyle = el.getAttribute("style") || "";
    const a4WidthPx = 794; // A4 at 96dpi
    const a4HeightPx = 1123; // A4 at 96dpi
    el.style.width = `${a4WidthPx}px`;
    el.style.minHeight = `${a4HeightPx}px`;
    el.style.maxWidth = `${a4WidthPx}px`;
    el.style.fontSize = "15px";

    const canvas = await html2canvas(el, {
      scale: 2,
      backgroundColor: "#ffffff",
      useCORS: true,
      width: a4WidthPx,
      height: a4HeightPx,
    });

    // Restore original style
    el.setAttribute("style", originalStyle);

    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");
    pdf.addImage(imgData, "PNG", 0, 0, 210, 297);

    const safeName = (activeName || "Candidate").replace(/\s+/g, "_");
    pdf.save(`${letterType === "offer" ? "OfferLetter" : "ExperienceLetter"}_${safeName}.pdf`);
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Letter Generator</h1>
          <p className="mt-1 text-sm text-muted-foreground">Generate offer letters and experience letters using the fixed Webtech99 format.</p>
        </div>

        <div className="grid gap-6 xl:grid-cols-[360px_minmax(0,1fr)]">
          <section className="stat-card h-fit space-y-5 print:hidden">
            <div className="space-y-3">
              <Label className="text-sm font-semibold text-foreground">Letter Type</Label>
              <RadioGroup value={letterType} onValueChange={(value) => setLetterType(value as LetterType)}>
                <div className="flex items-center space-x-3 rounded-lg border border-border bg-background p-3">
                  <RadioGroupItem value="offer" id="offer" />
                  <Label htmlFor="offer" className="cursor-pointer">Offer Letter</Label>
                </div>
                <div className="flex items-center space-x-3 rounded-lg border border-border bg-background p-3">
                  <RadioGroupItem value="experience" id="experience" />
                  <Label htmlFor="experience" className="cursor-pointer">Experience Letter</Label>
                </div>
              </RadioGroup>
            </div>

            {letterType === "offer" ? (
              <div className="space-y-4">
                <div>
                  <Label htmlFor="offer-salutation">Salutation</Label>
                  <select id="offer-salutation" value={offerForm.salutation} onChange={(e) => setOfferForm((prev) => ({ ...prev, salutation: e.target.value as OfferForm["salutation"] }))} className="mt-1 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                    <option>Mr.</option>
                    <option>Ms.</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="offer-name">Full Name</Label>
                  <Input id="offer-name" value={offerForm.fullName} onChange={(e) => setOfferForm((prev) => ({ ...prev, fullName: e.target.value }))} />
                </div>
                <div>
                  <Label htmlFor="offer-position">Position Offered</Label>
                  <Input id="offer-position" value={offerForm.position} onChange={(e) => setOfferForm((prev) => ({ ...prev, position: e.target.value }))} />
                </div>
                <div>
                  <Label htmlFor="offer-joining">Date of Joining</Label>
                  <Input id="offer-joining" type="date" value={offerForm.joiningDate} onChange={(e) => setOfferForm((prev) => ({ ...prev, joiningDate: e.target.value }))} />
                </div>
                <div>
                  <Label htmlFor="offer-timing">Work Timing</Label>
                  <Input id="offer-timing" value={offerForm.workTiming} onChange={(e) => setOfferForm((prev) => ({ ...prev, workTiming: e.target.value }))} />
                </div>
                <div>
                  <Label htmlFor="offer-salary">Monthly Salary</Label>
                  <Input id="offer-salary" type="number" min="0" value={offerForm.salary} onChange={(e) => setOfferForm((prev) => ({ ...prev, salary: e.target.value }))} />
                </div>
                <div>
                  <Label htmlFor="offer-salary-words">Salary in Words</Label>
                  <Input id="offer-salary-words" value={salaryInWords} readOnly />
                </div>
                <div>
                  <Label htmlFor="offer-letter-date">Letter Date</Label>
                  <Input id="offer-letter-date" type="date" value={offerForm.letterDate} onChange={(e) => setOfferForm((prev) => ({ ...prev, letterDate: e.target.value }))} />
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <Label htmlFor="exp-salutation">Salutation</Label>
                  <select id="exp-salutation" value={experienceForm.salutation} onChange={(e) => setExperienceForm((prev) => ({ ...prev, salutation: e.target.value as ExperienceForm["salutation"] }))} className="mt-1 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                    <option>Mr.</option>
                    <option>Ms.</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="exp-name">Full Name</Label>
                  <Input id="exp-name" value={experienceForm.fullName} onChange={(e) => setExperienceForm((prev) => ({ ...prev, fullName: e.target.value }))} />
                </div>
                <div>
                  <Label htmlFor="exp-position">Position / Job Role</Label>
                  <Input id="exp-position" value={experienceForm.position} onChange={(e) => setExperienceForm((prev) => ({ ...prev, position: e.target.value }))} />
                </div>
                <div>
                  <Label htmlFor="exp-joining">Date of Joining</Label>
                  <Input id="exp-joining" type="date" value={experienceForm.joiningDate} onChange={(e) => setExperienceForm((prev) => ({ ...prev, joiningDate: e.target.value }))} />
                </div>
                <div>
                  <Label htmlFor="exp-last-working">Last Working Date</Label>
                  <Input id="exp-last-working" type="date" value={experienceForm.lastWorkingDate} onChange={(e) => setExperienceForm((prev) => ({ ...prev, lastWorkingDate: e.target.value }))} />
                </div>
                <div>
                  <Label htmlFor="exp-letter-date">Letter Date</Label>
                  <Input id="exp-letter-date" type="date" value={experienceForm.letterDate} onChange={(e) => setExperienceForm((prev) => ({ ...prev, letterDate: e.target.value }))} />
                </div>
              </div>
            )}

            <div className="flex flex-wrap gap-3 pt-2">
              <Button type="button" onClick={() => setShowPreview(true)}>
                <Eye /> Preview
              </Button>
              <Button type="button" variant="outline" onClick={handlePrint}>
                <Printer /> Print
              </Button>
              <Button type="button" variant="secondary" onClick={handleDownloadPdf}>
                <Download /> Download as PDF
              </Button>
            </div>
          </section>

          <section className="letter-print-area">
            {showPreview && (
              <div ref={printRef}>
                {letterType === "offer" ? (
                  <OfferLetterPreview form={offerForm} salaryInWords={salaryInWords} />
                ) : (
                  <ExperienceLetterPreview form={experienceForm} />
                )}
              </div>
            )}
          </section>
        </div>
      </div>
    </Layout>
  );
}
