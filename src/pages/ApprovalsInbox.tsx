import { useState, useMemo, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useI18n } from "@/contexts/I18nContext";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { Search } from "lucide-react";

const pendingApprovals = [
  {
    id: "REQ-2025-001247",
    requestor: "Lt. Ahmed Al-Kuwari",
    unit: "Field Ops",
    service: "Desktop Phone",
    priority: "Standard",
    submitted: "Today, 14:58",
  },
  {
    id: "REQ-2025-001248",
    requestor: "Sgt. Fahad Al-Dosari",
    unit: "Intelligence",
    service: "Laptop",
    priority: "High",
    submitted: "Today, 13:22",
  },
  {
    id: "REQ-2025-001249",
    requestor: "Cpl. Nasser Al-Attiyah",
    unit: "Cyber Ops",
    service: "Network Access",
    priority: "High",
    submitted: "Today, 12:15",
  },
  {
    id: "REQ-2025-001250",
    requestor: "Lt. Saif Al-Kaabi",
    unit: "Field Ops",
    service: "Monitor",
    priority: "Standard",
    submitted: "Today, 11:40",
  },
  {
    id: "REQ-2025-001251",
    requestor: "Maj. Abdullah Al-Malki",
    unit: "Command Center",
    service: "Desktop Phone",
    priority: "High",
    submitted: "Today, 10:05",
  },
  {
    id: "REQ-2025-001252",
    requestor: "Cpt. Khalid Al-Marri",
    unit: "Security Division",
    service: "Laptop",
    priority: "Standard",
    submitted: "Today, 09:30",
  },
  {
    id: "REQ-2025-001253",
    requestor: "Lt. Mohammed Al-Suwaidi",
    unit: "Field Ops",
    service: "Network Access",
    priority: "High",
    submitted: "Today, 08:45",
  },
  {
    id: "REQ-2025-001254",
    requestor: "Sgt. Hamad Al-Mansoori",
    unit: "Intelligence",
    service: "Desktop Phone",
    priority: "Standard",
    submitted: "Yesterday, 17:20",
  },
  {
    id: "REQ-2025-001255",
    requestor: "Maj. Salim Al-Hashimi",
    unit: "Command Center",
    service: "Monitor",
    priority: "High",
    submitted: "Yesterday, 16:10",
  },
  {
    id: "REQ-2025-001256",
    requestor: "Lt. Youssef Al-Rashid",
    unit: "Cyber Ops",
    service: "Laptop",
    priority: "Standard",
    submitted: "Yesterday, 15:00",
  },
  {
    id: "REQ-2025-001257",
    requestor: "Cpl. Ali Al-Thani",
    unit: "Field Ops",
    service: "Desktop Phone",
    priority: "High",
    submitted: "Yesterday, 14:30",
  },
  {
    id: "REQ-2025-001258",
    requestor: "Sgt. Omar Al-Qasimi",
    unit: "Security Division",
    service: "Network Access",
    priority: "Standard",
    submitted: "Yesterday, 13:15",
  },
  {
    id: "REQ-2025-001259",
    requestor: "Lt. Hassan Al-Mazrouei",
    unit: "Intelligence",
    service: "Monitor",
    priority: "High",
    submitted: "Yesterday, 12:00",
  },
  {
    id: "REQ-2025-001260",
    requestor: "Maj. Tariq Al-Nuaimi",
    unit: "Command Center",
    service: "Laptop",
    priority: "Standard",
    submitted: "Yesterday, 11:20",
  },
  {
    id: "REQ-2025-001261",
    requestor: "Cpt. Badr Al-Dhaheri",
    unit: "Cyber Ops",
    service: "Desktop Phone",
    priority: "High",
    submitted: "Yesterday, 10:45",
  },
];

export default function ApprovalsInbox() {
  const navigate = useNavigate();
  const { t } = useI18n();
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const filteredApprovals = useMemo(() => {
    if (!searchQuery.trim()) {
      return pendingApprovals;
    }
    
    const query = searchQuery.toLowerCase().trim();
    return pendingApprovals.filter((approval) => {
      const searchableText = [
        approval.id,
        approval.requestor,
        approval.unit,
        approval.service,
        approval.priority,
        approval.submitted,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      
      return searchableText.includes(query);
    });
  }, [searchQuery]);

  const paginatedApprovals = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return filteredApprovals.slice(startIndex, endIndex);
  }, [filteredApprovals, currentPage]);

  const totalPages = Math.ceil(filteredApprovals.length / itemsPerPage);

  // Reset to page 1 when search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  return (
    <div className="container mx-auto px-6 py-8">
        <Button
          variant="ghost"
          onClick={() => navigate("/commander/dashboard")}
          className="mb-4"
        >
          {t("approvalsInbox.backToDashboard")}
        </Button>

        <div className="mb-6">
          <h2 className="font-montserrat font-bold text-2xl text-charcoal mb-2">
            {t("approvalsInbox.title")}
          </h2>
          <p className="text-muted-foreground font-open-sans">
            {t("approvalsInbox.subtitle")}
          </p>
        </div>

        <Card className="p-6">
          <div className="mb-4 flex justify-end">
            <div className="relative max-w-md w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder={t("approvalsInbox.searchPlaceholder")}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 font-open-sans"
              />
            </div>
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="font-montserrat font-semibold">{t("approvalsInbox.requestId")}</TableHead>
                <TableHead className="font-montserrat font-semibold">{t("approvalsInbox.requestor")}</TableHead>
                <TableHead className="font-montserrat font-semibold">{t("approvalsInbox.unit")}</TableHead>
                <TableHead className="font-montserrat font-semibold">{t("approvalsInbox.service")}</TableHead>
                <TableHead className="font-montserrat font-semibold">{t("approvalsInbox.priority")}</TableHead>
                <TableHead className="font-montserrat font-semibold">{t("approvalsInbox.submitted")}</TableHead>
                <TableHead className="font-montserrat font-semibold">{t("approvalsInbox.action")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedApprovals.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-8 text-muted-foreground font-open-sans">
                    {searchQuery ? t("approvalsInbox.noResults") : t("approvalsInbox.noApprovals")}
                  </TableCell>
                </TableRow>
              ) : (
                paginatedApprovals.map((approval) => (
                <TableRow key={approval.id} className="hover:bg-muted/50">
                  <TableCell className="font-montserrat font-semibold text-primary">
                    {approval.id}
                  </TableCell>
                  <TableCell className="font-open-sans">{approval.requestor}</TableCell>
                  <TableCell className="font-open-sans">{approval.unit}</TableCell>
                  <TableCell className="font-open-sans">{approval.service}</TableCell>
                  <TableCell>
                    <Badge
                      variant={approval.priority === "High" ? "destructive" : "secondary"}
                      className="font-open-sans"
                    >
                      {approval.priority === "High" ? t("common.high") : t("common.standard")}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-open-sans text-sm text-muted-foreground">
                    {approval.submitted}
                  </TableCell>
                  <TableCell>
                    <Button
                      size="sm"
                      onClick={() => navigate("/commander/approval-detail")}
                      className="font-montserrat"
                    >
                      {t("common.review")}
                    </Button>
                  </TableCell>
                </TableRow>
              )))}
            </TableBody>
          </Table>
          {totalPages > 1 && (
            <div className="mt-4 flex justify-end">
              <Pagination>
                <PaginationContent>
                  <PaginationItem>
                    <PaginationPrevious
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        setCurrentPage((prev) => Math.max(1, prev - 1));
                      }}
                      className={currentPage === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}
                    />
                  </PaginationItem>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <PaginationItem key={page}>
                      <PaginationLink
                        href="#"
                        onClick={(e) => {
                          e.preventDefault();
                          setCurrentPage(page);
                        }}
                        isActive={currentPage === page}
                        className="cursor-pointer"
                      >
                        {page}
                      </PaginationLink>
                    </PaginationItem>
                  ))}
                  <PaginationItem>
                    <PaginationNext
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        setCurrentPage((prev) => Math.min(totalPages, prev + 1));
                      }}
                      className={currentPage === totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"}
                    />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </div>
          )}
          {filteredApprovals.length > 0 && (
            <div className="mt-2 text-sm text-muted-foreground font-open-sans text-right">
              {t("approvalsInbox.showing")} {(currentPage - 1) * itemsPerPage + 1} - {Math.min(currentPage * itemsPerPage, filteredApprovals.length)} {t("approvalsInbox.of")} {filteredApprovals.length}
            </div>
          )}
        </Card>
      </div>
  );
}
