import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Award,
  Bell,
  BookOpen,
  Briefcase,
  Building2,
  Calendar,
  CheckSquare,
  ChevronRight,
  ClipboardList,
  ExternalLink,
  FileText,
  GraduationCap,
  MapPin,
  Newspaper,
  Search,
  Shield,
  Star,
} from "lucide-react";
import { useMemo, useState } from "react";
import { Category, Status } from "./backend.d";
import { useAnnouncements, useJobAlerts } from "./hooks/useQueries";
import { formatDate, isWithinDays } from "./utils/dateUtils";

// ─── Tab config ───────────────────────────────────────────────────────────────
const TABS = [
  {
    id: "home",
    label: "Home",
    icon: <Newspaper className="h-3.5 w-3.5" />,
    category: null,
  },
  {
    id: "csc",
    label: "CSC",
    icon: <Building2 className="h-3.5 w-3.5" />,
    category: Category.CSC,
  },
  {
    id: "sarkari",
    label: "Sarkari Jobs",
    icon: <Briefcase className="h-3.5 w-3.5" />,
    category: Category.SarkariJobs,
  },
  {
    id: "scheme",
    label: "Govt Scheme",
    icon: <BookOpen className="h-3.5 w-3.5" />,
    category: Category.GovtScheme,
  },
  {
    id: "admit",
    label: "Admit Cards",
    icon: <FileText className="h-3.5 w-3.5" />,
    category: Category.AdmitCards,
  },
  {
    id: "results",
    label: "Results",
    icon: <Award className="h-3.5 w-3.5" />,
    category: Category.Results,
  },
  {
    id: "offline",
    label: "Offline Form",
    icon: <ClipboardList className="h-3.5 w-3.5" />,
    category: Category.OfflineForm,
  },
  {
    id: "admission",
    label: "Admission",
    icon: <GraduationCap className="h-3.5 w-3.5" />,
    category: Category.Admission,
  },
  {
    id: "haryana",
    label: "Haryana Jobs",
    icon: <MapPin className="h-3.5 w-3.5" />,
    category: Category.HaryanaJobs,
  },
  {
    id: "center",
    label: "Center Jobs",
    icon: <Building2 className="h-3.5 w-3.5" />,
    category: Category.CenterJobs,
  },
  {
    id: "answerkeys",
    label: "Answer Keys",
    icon: <CheckSquare className="h-3.5 w-3.5" />,
    category: Category.AnswerKeys,
  },
  {
    id: "scholarships",
    label: "Scholarships",
    icon: <Star className="h-3.5 w-3.5" />,
    category: Category.Scholarships,
  },
] as const;

// ─── Sample / fallback data ────────────────────────────────────────────────────
const now = BigInt(Date.now()) * 1_000_000n;
const daysAgo = (d: number) => now - BigInt(d) * 86_400_000_000_000n;
const daysLater = (d: number) => now + BigInt(d) * 86_400_000_000_000n;

const SAMPLE_ALERTS = [
  {
    id: 1n,
    title: "SSC CGL 2026 Notification",
    category: Category.SarkariJobs,
    organization: "Staff Selection Commission",
    description: "Combined Graduate Level Examination 2026",
    postDate: daysAgo(2),
    lastDate: daysLater(25),
    applyLink: "https://ssc.nic.in",
    status: Status.New,
  },
  {
    id: 2n,
    title: "HSSC Group D Bharti 2026",
    category: Category.HaryanaJobs,
    organization: "Haryana Staff Selection Commission",
    description: "6000 posts for Group D recruitment",
    postDate: daysAgo(3),
    lastDate: daysLater(18),
    applyLink: "https://hssc.gov.in",
    status: Status.New,
  },
  {
    id: 3n,
    title: "UPSC Civil Services 2026",
    category: Category.CenterJobs,
    organization: "Union Public Service Commission",
    description: "IAS/IPS/IFS Preliminary Examination",
    postDate: daysAgo(5),
    lastDate: daysLater(40),
    applyLink: "https://upsc.gov.in",
    status: Status.Active,
  },
  {
    id: 4n,
    title: "NTA JEE Main 2026 Admit Card",
    category: Category.AdmitCards,
    organization: "National Testing Agency",
    description: "Download JEE Mains Session 1 Admit Card",
    postDate: daysAgo(1),
    lastDate: daysLater(10),
    applyLink: "https://jeemain.nta.nic.in",
    status: Status.New,
  },
  {
    id: 5n,
    title: "IBPS PO Result 2025",
    category: Category.Results,
    organization: "Institute of Banking Personnel Selection",
    description: "IBPS PO Prelims Result declared",
    postDate: daysAgo(0),
    lastDate: undefined,
    applyLink: "https://ibps.in",
    status: Status.Active,
  },
  {
    id: 6n,
    title: "PM Kisan Yojana Registration",
    category: Category.GovtScheme,
    organization: "Ministry of Agriculture",
    description: "Pradhan Mantri Kisan Samman Nidhi - New Registrations",
    postDate: daysAgo(7),
    lastDate: daysLater(60),
    applyLink: "https://pmkisan.gov.in",
    status: Status.Active,
  },
  {
    id: 7n,
    title: "CSC VLE Registration 2026",
    category: Category.CSC,
    organization: "Common Service Centres",
    description: "Apply for Village Level Entrepreneur post",
    postDate: daysAgo(4),
    lastDate: daysLater(30),
    applyLink: "https://register.csc.gov.in",
    status: Status.Active,
  },
  {
    id: 8n,
    title: "NEET UG 2026 Application Form",
    category: Category.Admission,
    organization: "National Testing Agency",
    description:
      "Medical UG Admission - National Eligibility cum Entrance Test",
    postDate: daysAgo(6),
    lastDate: daysLater(35),
    applyLink: "https://neet.nta.nic.in",
    status: Status.Active,
  },
  {
    id: 9n,
    title: "SSC CHSL Answer Key 2025",
    category: Category.AnswerKeys,
    organization: "Staff Selection Commission",
    description: "CHSL Tier-1 Provisional Answer Key Released",
    postDate: daysAgo(1),
    lastDate: daysLater(7),
    applyLink: "https://ssc.nic.in",
    status: Status.New,
  },
  {
    id: 10n,
    title: "National Merit Scholarship 2026",
    category: Category.Scholarships,
    organization: "Ministry of Education",
    description: "NMMS Scholarship for Class 8 Students",
    postDate: daysAgo(8),
    lastDate: daysLater(45),
    applyLink: "https://scholarships.gov.in",
    status: Status.Active,
  },
  {
    id: 11n,
    title: "Railway NTPC Offline Form",
    category: Category.OfflineForm,
    organization: "Railway Recruitment Board",
    description: "Non-Technical Popular Category - Offline Application",
    postDate: daysAgo(3),
    lastDate: daysLater(15),
    applyLink: "https://rrbcdg.gov.in",
    status: Status.New,
  },
  {
    id: 12n,
    title: "HPSC HCS Recruitment 2026",
    category: Category.HaryanaJobs,
    organization: "Haryana Public Service Commission",
    description: "50 Posts of Haryana Civil Service",
    postDate: daysAgo(10),
    lastDate: daysLater(20),
    applyLink: "https://hpsc.gov.in",
    status: Status.Active,
  },
  {
    id: 13n,
    title: "RPSC RAS Pre Exam Result",
    category: Category.Results,
    organization: "Rajasthan Public Service Commission",
    description: "RAS/RTS Pre Exam Result 2025 Declared",
    postDate: daysAgo(2),
    lastDate: undefined,
    applyLink: "https://rpsc.rajasthan.gov.in",
    status: Status.New,
  },
  {
    id: 14n,
    title: "Delhi Police Constable Recruit",
    category: Category.CenterJobs,
    organization: "Delhi Police",
    description: "5000 Constable posts SSC exam",
    postDate: daysAgo(12),
    lastDate: daysLater(8),
    applyLink: "https://delhipolice.gov.in",
    status: Status.Active,
  },
  {
    id: 15n,
    title: "NEET PG 2026 Admit Card",
    category: Category.AdmitCards,
    organization: "National Testing Agency",
    description: "NEET PG Hall Ticket Download",
    postDate: daysAgo(0),
    lastDate: daysLater(5),
    applyLink: "https://neetpg.nta.nic.in",
    status: Status.New,
  },
  {
    id: 16n,
    title: "Atal Pension Yojana Enrollment",
    category: Category.GovtScheme,
    organization: "PFRDA",
    description: "Retirement Savings Scheme for unorganised sector",
    postDate: daysAgo(15),
    lastDate: daysLater(90),
    applyLink: "https://npscra.nsdl.co.in",
    status: Status.Active,
  },
  {
    id: 17n,
    title: "CUCET Admission 2026",
    category: Category.Admission,
    organization: "NTA - Central Universities",
    description: "Central University Common Entrance Test",
    postDate: daysAgo(5),
    lastDate: daysLater(28),
    applyLink: "https://cucet.nta.nic.in",
    status: Status.Active,
  },
  {
    id: 18n,
    title: "SSC GD Answer Key 2025",
    category: Category.AnswerKeys,
    organization: "Staff Selection Commission",
    description: "General Duty Constable Answer Key",
    postDate: daysAgo(3),
    lastDate: daysLater(4),
    applyLink: "https://ssc.nic.in",
    status: Status.Active,
  },
  {
    id: 19n,
    title: "Post Matric Scholarship SC/ST 2026",
    category: Category.Scholarships,
    organization: "Ministry of Social Justice",
    description: "Scholarship for SC/ST students pursuing PG",
    postDate: daysAgo(9),
    lastDate: daysLater(50),
    applyLink: "https://scholarships.gov.in",
    status: Status.Active,
  },
  {
    id: 20n,
    title: "HTET Admit Card 2026",
    category: Category.AdmitCards,
    organization: "Board of School Education Haryana",
    description: "Haryana Teacher Eligibility Test Hall Ticket",
    postDate: daysAgo(1),
    lastDate: daysLater(12),
    applyLink: "https://haryanatet.in",
    status: Status.New,
  },
];

const SAMPLE_ANNOUNCEMENTS = [
  {
    id: "ann-1",
    message: "🔥 SSC CGL 2026 Notification Out! Apply before 25 March 2026",
    date: daysAgo(1),
  },
  {
    id: "ann-2",
    message: "📢 HSSC Group D Bharti 2026 - 6000 Posts Available",
    date: daysAgo(2),
  },
  {
    id: "ann-3",
    message: "🎯 UPSC Civil Services 2026 Application Open",
    date: daysAgo(3),
  },
  {
    id: "ann-4",
    message: "📋 NTA JEE Main 2026 Admit Card Released",
    date: daysAgo(0),
  },
  {
    id: "ann-5",
    message: "✅ IBPS PO Prelims Result 2025 Declared",
    date: daysAgo(0),
  },
  {
    id: "ann-6",
    message: "🏆 Railway NTPC New Recruitment - Apply Now",
    date: daysAgo(4),
  },
];

type AlertItem = (typeof SAMPLE_ALERTS)[0];

// ─── Helper Components ─────────────────────────────────────────────────────────

function StatusBadge({ status }: { status: Status }) {
  if (status === Status.New) {
    return (
      <span
        className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-bold"
        style={{
          backgroundColor: "oklch(0.92 0.08 145)",
          color: "oklch(0.30 0.15 145)",
        }}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
        NEW
      </span>
    );
  }
  if (status === Status.Active) {
    return (
      <span
        className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-bold"
        style={{
          backgroundColor: "oklch(0.90 0.06 245)",
          color: "oklch(0.30 0.12 245)",
        }}
      >
        ACTIVE
      </span>
    );
  }
  return (
    <span
      className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-semibold"
      style={{
        backgroundColor: "oklch(0.88 0.01 240)",
        color: "oklch(0.50 0.02 240)",
      }}
    >
      CLOSED
    </span>
  );
}

function LatestUpdateRow({
  alert,
  idx,
  onTabSwitch,
}: {
  alert: AlertItem;
  idx: number;
  onTabSwitch: (cat: Category | null) => void;
}) {
  const tabForCat = TABS.find((t) => t.category === alert.category);
  const isNew = isWithinDays(alert.postDate, 7);

  const handleClick = () => onTabSwitch(alert.category);
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") onTabSwitch(alert.category);
  };

  return (
    <button
      type="button"
      className="w-full flex items-start gap-3 py-2.5 border-b border-border last:border-0 cursor-pointer group text-left"
      onClick={handleClick}
      onKeyDown={handleKeyDown}
    >
      <span className="mt-0.5 min-w-[1.5rem] text-center text-xs font-bold text-muted-foreground">
        {idx}.
      </span>
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-semibold text-foreground group-hover:text-gov-saffron-dark transition-colors line-clamp-1">
            {alert.title}
          </span>
          {isNew && (
            <span
              className="shrink-0 text-[10px] font-bold px-1.5 py-0.5 rounded"
              style={{
                backgroundColor: "oklch(0.92 0.12 38)",
                color: "oklch(0.40 0.18 38)",
              }}
            >
              NEW
            </span>
          )}
        </div>
        <div className="flex flex-wrap gap-3 mt-0.5 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Building2 className="h-3 w-3" />
            {alert.organization}
          </span>
          {alert.lastDate && (
            <span className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              Last: {formatDate(alert.lastDate)}
            </span>
          )}
        </div>
      </div>
      <div className="flex items-center gap-2 shrink-0">
        {tabForCat && (
          <span
            className="hidden sm:inline text-[10px] px-1.5 py-0.5 rounded font-medium"
            style={{
              backgroundColor: "oklch(0.92 0.03 245)",
              color: "oklch(0.35 0.09 245)",
            }}
          >
            {tabForCat.label}
          </span>
        )}
        <ChevronRight className="h-4 w-4 text-muted-foreground" />
      </div>
    </button>
  );
}

function LoadingRows() {
  return (
    <div data-ocid="jobs.loading_state" className="space-y-2 p-4">
      {["r1", "r2", "r3", "r4", "r5", "r6"].map((rowKey) => (
        <div key={rowKey} className="flex gap-3 items-center">
          <Skeleton className="h-4 w-6 rounded" />
          <Skeleton className="h-4 flex-1 rounded" />
          <Skeleton className="h-4 w-28 rounded" />
          <Skeleton className="h-4 w-20 rounded" />
          <Skeleton className="h-6 w-16 rounded" />
          <Skeleton className="h-7 w-20 rounded" />
        </div>
      ))}
    </div>
  );
}

function EmptyState({ categoryLabel }: { categoryLabel: string }) {
  return (
    <div
      data-ocid="jobs.empty_state"
      className="flex flex-col items-center justify-center py-16 px-4 text-center"
    >
      <div
        className="w-16 h-16 rounded-full flex items-center justify-center mb-4"
        style={{ backgroundColor: "oklch(0.93 0.03 245)" }}
      >
        <FileText
          className="h-7 w-7"
          style={{ color: "oklch(0.45 0.10 245)" }}
        />
      </div>
      <p className="text-base font-semibold text-foreground mb-1">
        No listings found
      </p>
      <p className="text-sm text-muted-foreground">
        No {categoryLabel} listings available right now. Check back soon.
      </p>
    </div>
  );
}

// ─── Main Jobs Table ───────────────────────────────────────────────────────────

interface JobsTableProps {
  alerts: AlertItem[];
  isLoading: boolean;
  searchTerm: string;
  categoryLabel: string;
}

function JobsTable({
  alerts,
  isLoading,
  searchTerm,
  categoryLabel,
}: JobsTableProps) {
  const filtered = useMemo(() => {
    const q = searchTerm.toLowerCase();
    if (!q) return alerts;
    return alerts.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.organization.toLowerCase().includes(q),
    );
  }, [alerts, searchTerm]);

  if (isLoading) return <LoadingRows />;
  if (filtered.length === 0)
    return <EmptyState categoryLabel={categoryLabel} />;

  return (
    <div className="overflow-x-auto">
      <table className="w-full gov-table" data-ocid="jobs.table">
        <thead>
          <tr>
            <th className="text-left w-12">S.No</th>
            <th className="text-left">Post Name</th>
            <th className="text-left hidden md:table-cell">Organization</th>
            <th className="text-left hidden sm:table-cell w-28">Last Date</th>
            <th className="text-left w-20">Status</th>
            <th className="text-left w-24">Action</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((alert, idx) => (
            <tr key={String(alert.id)} data-ocid={`jobs.row.${idx + 1}`}>
              <td className="font-medium text-muted-foreground">{idx + 1}</td>
              <td>
                <div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="font-semibold text-foreground text-sm">
                      {alert.title}
                    </span>
                    {isWithinDays(alert.postDate, 7) && (
                      <span
                        className="text-[10px] font-bold px-1.5 py-0.5 rounded animate-pulse"
                        style={{
                          backgroundColor: "oklch(0.92 0.12 38)",
                          color: "oklch(0.38 0.18 38)",
                        }}
                      >
                        NEW
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-muted-foreground mt-0.5 md:hidden">
                    {alert.organization}
                  </div>
                </div>
              </td>
              <td className="hidden md:table-cell text-sm text-muted-foreground">
                {alert.organization}
              </td>
              <td className="hidden sm:table-cell text-sm">
                {alert.lastDate ? (
                  <span
                    className="font-medium"
                    style={{ color: "oklch(0.45 0.18 25)" }}
                  >
                    {formatDate(alert.lastDate)}
                  </span>
                ) : (
                  <span className="text-muted-foreground">—</span>
                )}
              </td>
              <td>
                <StatusBadge status={alert.status} />
              </td>
              <td>
                {alert.applyLink ? (
                  <Button
                    type="button"
                    size="sm"
                    className="h-7 text-xs px-3 font-semibold"
                    style={{
                      backgroundColor: "oklch(0.28 0.08 245)",
                      color: "oklch(0.97 0 0)",
                    }}
                    data-ocid={`apply.button.${idx + 1}`}
                    onClick={() =>
                      window.open(
                        alert.applyLink,
                        "_blank",
                        "noopener,noreferrer",
                      )
                    }
                  >
                    Apply
                    <ExternalLink className="ml-1 h-3 w-3" />
                  </Button>
                ) : (
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    className="h-7 text-xs px-3"
                    disabled
                  >
                    N/A
                  </Button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ─── Home Tab ─────────────────────────────────────────────────────────────────

interface HomeTabProps {
  allAlerts: AlertItem[];
  isLoading: boolean;
  onTabSwitch: (cat: Category | null) => void;
}

function HomeTab({ allAlerts, isLoading, onTabSwitch }: HomeTabProps) {
  const latest = useMemo(
    () =>
      [...allAlerts]
        .sort((a, b) => {
          const diff = b.postDate - a.postDate;
          return diff > 0n ? 1 : diff < 0n ? -1 : 0;
        })
        .slice(0, 10),
    [allAlerts],
  );

  const stats = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const a of allAlerts) {
      counts[a.category] = (counts[a.category] || 0) + 1;
    }
    return [
      {
        label: "Total Jobs",
        value: allAlerts.length,
        icon: <Briefcase className="h-5 w-5" />,
      },
      {
        label: "Sarkari Jobs",
        value: counts[Category.SarkariJobs] || 0,
        icon: <Building2 className="h-5 w-5" />,
      },
      {
        label: "Results",
        value: counts[Category.Results] || 0,
        icon: <Award className="h-5 w-5" />,
      },
      {
        label: "Admit Cards",
        value: counts[Category.AdmitCards] || 0,
        icon: <FileText className="h-5 w-5" />,
      },
      {
        label: "Schemes",
        value: counts[Category.GovtScheme] || 0,
        icon: <BookOpen className="h-5 w-5" />,
      },
      {
        label: "Haryana Jobs",
        value: counts[Category.HaryanaJobs] || 0,
        icon: <MapPin className="h-5 w-5" />,
      },
    ];
  }, [allAlerts]);

  const categoryGroups = useMemo(() => {
    const groups: {
      tab: (typeof TABS)[number];
      items: AlertItem[];
    }[] = [];
    for (const tab of TABS) {
      if (tab.category === null) continue;
      const items = allAlerts
        .filter((a) => a.category === tab.category)
        .slice(0, 4);
      if (items.length > 0) {
        groups.push({ tab, items });
      }
    }
    return groups;
  }, [allAlerts]);

  return (
    <div className="space-y-6">
      {/* Stats Strip */}
      <div className="stats-strip rounded-md overflow-hidden">
        <div className="flex overflow-x-auto scrollbar-hide">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex-1 min-w-[100px] flex flex-col items-center justify-center gap-1 py-4 px-3 text-white border-r border-white/10 last:border-0"
            >
              <div className="opacity-80">{stat.icon}</div>
              <div className="text-xl font-bold font-display">{stat.value}</div>
              <div className="text-[10px] font-medium opacity-80 text-center leading-tight">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Latest Updates */}
      <div className="bg-card rounded-md border border-border shadow-gov overflow-hidden">
        <div
          className="flex items-center gap-2 px-4 py-2.5 border-b border-border"
          style={{
            backgroundColor: "oklch(0.26 0.08 246)",
            color: "oklch(0.97 0 0)",
          }}
        >
          <Bell className="h-4 w-4" style={{ color: "oklch(0.72 0.20 52)" }} />
          <span className="font-bold text-sm tracking-wide">
            LATEST UPDATES
          </span>
        </div>
        <div className="p-4">
          {isLoading ? (
            <div className="space-y-3">
              {["s1", "s2", "s3", "s4", "s5", "s6"].map((sk) => (
                <Skeleton key={sk} className="h-12 w-full rounded" />
              ))}
            </div>
          ) : (
            latest.map((alert, i) => (
              <LatestUpdateRow
                key={String(alert.id)}
                alert={alert}
                idx={i + 1}
                onTabSwitch={onTabSwitch}
              />
            ))
          )}
        </div>
      </div>

      {/* Category Quick Access */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {categoryGroups.slice(0, 6).map(({ tab, items }) => {
          const handleHeaderClick = () => onTabSwitch(tab.category);
          const handleHeaderKeyDown = (e: React.KeyboardEvent) => {
            if (e.key === "Enter" || e.key === " ") onTabSwitch(tab.category);
          };
          return (
            <div
              key={tab.id}
              className="bg-card border border-border rounded-md shadow-gov overflow-hidden"
            >
              <button
                type="button"
                className="w-full flex items-center justify-between px-3 py-2 cursor-pointer"
                style={{ backgroundColor: "oklch(0.26 0.08 246)" }}
                onClick={handleHeaderClick}
                onKeyDown={handleHeaderKeyDown}
              >
                <div className="flex items-center gap-2 text-white">
                  <span style={{ color: "oklch(0.72 0.20 52)" }}>
                    {tab.icon}
                  </span>
                  <span className="font-bold text-xs tracking-wider uppercase">
                    {tab.label}
                  </span>
                </div>
                <span
                  className="text-[10px] font-medium px-2 py-0.5 rounded"
                  style={{
                    backgroundColor: "oklch(0.72 0.20 52)",
                    color: "oklch(0.12 0.02 240)",
                  }}
                >
                  View All
                </span>
              </button>
              <div className="divide-y divide-border">
                {items.map((item) => (
                  <div
                    key={String(item.id)}
                    className="flex items-center justify-between px-3 py-2 hover:bg-muted transition-colors group"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <ChevronRight className="h-3 w-3 shrink-0 text-muted-foreground" />
                      <span className="text-xs font-medium truncate group-hover:text-gov-saffron-dark transition-colors">
                        {item.title}
                      </span>
                      {isWithinDays(item.postDate, 7) && (
                        <span
                          className="shrink-0 text-[9px] font-bold px-1 rounded"
                          style={{
                            backgroundColor: "oklch(0.92 0.12 38)",
                            color: "oklch(0.38 0.18 38)",
                          }}
                        >
                          NEW
                        </span>
                      )}
                    </div>
                    {item.lastDate && (
                      <span className="text-[10px] text-muted-foreground shrink-0 ml-2">
                        {formatDate(item.lastDate)}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("home");
  const [searchTerm, setSearchTerm] = useState("");

  const { data: backendAlerts, isLoading: alertsLoading } = useJobAlerts();
  const { data: backendAnnouncements } = useAnnouncements();

  const allAlerts = (
    backendAlerts && backendAlerts.length > 0 ? backendAlerts : SAMPLE_ALERTS
  ) as AlertItem[];
  const announcementsRaw =
    backendAnnouncements && backendAnnouncements.length > 0
      ? backendAnnouncements
      : SAMPLE_ANNOUNCEMENTS;

  // Normalize: ensure every announcement has a stable key
  const announcements = announcementsRaw.map((ann, i) => ({
    ...ann,
    key: "id" in ann && ann.id ? String(ann.id) : `ann-${i}`,
  }));

  const activeTabConfig = TABS.find((t) => t.id === activeTab) ?? TABS[0];

  const filteredAlerts = useMemo(() => {
    if (!activeTabConfig.category) return allAlerts;
    return allAlerts.filter((a) => a.category === activeTabConfig.category);
  }, [allAlerts, activeTabConfig.category]);

  const handleTabSwitch = (cat: Category | null) => {
    if (cat === null) {
      setActiveTab("home");
    } else {
      const tab = TABS.find((t) => t.category === cat);
      if (tab) setActiveTab(tab.id);
    }
    setSearchTerm("");
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* ── Header ── */}
      <header className="header-gradient shadow-gov-lg">
        <div className="max-w-7xl mx-auto px-3 sm:px-6">
          <div className="flex items-center gap-3 py-3">
            <div
              className="flex items-center justify-center w-12 h-12 rounded-md shrink-0"
              style={{ backgroundColor: "oklch(0.72 0.20 52)" }}
            >
              <Shield className="h-7 w-7 text-white" />
            </div>
            <div>
              <h1 className="font-display font-bold text-white text-lg sm:text-xl leading-tight tracking-tight">
                All Government Jobs &amp; CS Alert
              </h1>
              <p
                className="text-xs sm:text-sm font-medium"
                style={{ color: "oklch(0.85 0.08 52)" }}
              >
                सरकारी नौकरी &nbsp;|&nbsp; Sarkari Result &nbsp;|&nbsp; CS Alert
                &nbsp;|&nbsp; Haryana Jobs
              </p>
            </div>
            <div className="ml-auto hidden sm:flex items-center gap-2">
              <Badge
                className="text-xs px-3 py-1 font-bold"
                style={{
                  backgroundColor: "oklch(0.72 0.20 52)",
                  color: "oklch(0.12 0 0)",
                }}
              >
                🔴 LIVE
              </Badge>
            </div>
          </div>
        </div>

        {/* Ticker Bar */}
        <div className="ticker-bar overflow-hidden py-1.5">
          <div className="marquee-track">
            {announcements.map((ann) => (
              <span
                key={ann.key}
                className="inline-flex items-center gap-2 text-white text-xs font-semibold px-8"
              >
                <Bell className="h-3 w-3 inline" />
                {ann.message}
                <span className="opacity-60 mx-4">●</span>
              </span>
            ))}
            {/* Duplicate for seamless loop */}
            {announcements.map((ann) => (
              <span
                key={`dup-${ann.key}`}
                className="inline-flex items-center gap-2 text-white text-xs font-semibold px-8"
              >
                <Bell className="h-3 w-3 inline" />
                {ann.message}
                <span className="opacity-60 mx-4">●</span>
              </span>
            ))}
          </div>
        </div>
      </header>

      {/* ── Tab Navigation ── */}
      <nav className="tab-strip sticky top-0 z-40 shadow-gov">
        <div className="max-w-7xl mx-auto px-1 sm:px-6">
          <div className="flex overflow-x-auto scrollbar-hide">
            {TABS.map((tab, tabIdx) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  type="button"
                  key={tab.id}
                  data-ocid={`nav.tab.${tabIdx + 1}`}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setSearchTerm("");
                  }}
                  className="flex items-center gap-1.5 whitespace-nowrap px-3 py-2.5 text-xs font-semibold transition-all shrink-0 relative"
                  style={{
                    color: isActive
                      ? "oklch(0.12 0.02 40)"
                      : "oklch(0.82 0.03 240)",
                    backgroundColor: isActive
                      ? "oklch(0.72 0.20 52)"
                      : "transparent",
                  }}
                >
                  {tab.icon}
                  {tab.label}
                  {isActive && (
                    <span
                      className="absolute bottom-0 left-0 right-0 h-0.5"
                      style={{ backgroundColor: "oklch(0.55 0.18 38)" }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* ── Main Content ── */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-3 sm:px-6 py-4">
        {activeTab === "home" ? (
          <HomeTab
            allAlerts={allAlerts}
            isLoading={alertsLoading}
            onTabSwitch={handleTabSwitch}
          />
        ) : (
          <div className="space-y-3">
            {/* Section Header */}
            <div
              className="flex items-center gap-2 pb-1 border-b-2"
              style={{ borderColor: "oklch(0.72 0.20 52)" }}
            >
              <span style={{ color: "oklch(0.28 0.08 245)" }}>
                {activeTabConfig.icon}
              </span>
              <h2 className="font-display font-bold text-base sm:text-lg text-foreground">
                {activeTabConfig.label}
              </h2>
              <span className="text-xs text-muted-foreground ml-auto">
                {filteredAlerts.length} listing
                {filteredAlerts.length !== 1 ? "s" : ""}
              </span>
            </div>

            {/* Search Bar */}
            <div className="relative max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
              <Input
                data-ocid="search.input"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={`Search ${activeTabConfig.label}...`}
                className="pl-8 h-8 text-sm"
              />
            </div>

            {/* Table */}
            <div className="bg-card border border-border rounded-md shadow-gov overflow-hidden">
              <JobsTable
                alerts={filteredAlerts}
                isLoading={alertsLoading}
                searchTerm={searchTerm}
                categoryLabel={activeTabConfig.label}
              />
            </div>
          </div>
        )}
      </main>

      {/* ── Footer ── */}
      <footer
        className="mt-8 border-t border-border"
        style={{ backgroundColor: "oklch(0.22 0.08 247)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 text-center">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Shield
              className="h-5 w-5"
              style={{ color: "oklch(0.72 0.20 52)" }}
            />
            <span className="font-display font-bold text-white text-sm">
              All Government Jobs &amp; CS Alert
            </span>
          </div>
          <p
            className="text-xs mb-3 max-w-2xl mx-auto"
            style={{ color: "oklch(0.70 0.03 240)" }}
          >
            <strong className="text-white">Disclaimer:</strong> This website
            provides information about government jobs, results, admit cards and
            schemes for informational purposes only. We are not affiliated with
            any government body. Always verify information from official
            websites before applying.
          </p>
          <div className="text-xs" style={{ color: "oklch(0.60 0.03 240)" }}>
            &copy; {new Date().getFullYear()}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                typeof window !== "undefined" ? window.location.hostname : "",
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-white transition-colors"
            >
              caffeine.ai
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
