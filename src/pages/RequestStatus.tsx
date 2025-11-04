import { useState, useMemo, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { StatusTracker } from "@/components/StatusTracker";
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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { Eye, Search } from "lucide-react";

interface Request {
  id: string;
  serviceType: string;
  status: "pending" | "inProgress" | "approved" | "rejected" | "completed";
  submittedDate: string;
  phoneModel?: string;
  location?: string;
  justification?: string;
}

const mockRequests: Request[] = [
  {
    id: "REQ-2025-001247",
    serviceType: "Desktop Phone",
    status: "inProgress",
    submittedDate: "2025-01-15",
    phoneModel: "Cisco 8841",
    location: "Building 3, Room 214, Desk 8",
    justification: "Required for operational duty station",
  },
  {
    id: "REQ-2025-001235",
    serviceType: "Desktop Phone",
    status: "completed",
    submittedDate: "2025-01-10",
    phoneModel: "Cisco 7821",
    location: "Building 2, Room 101, Desk 3",
    justification: "Replacement for damaged equipment",
  },
  {
    id: "REQ-2025-001198",
    serviceType: "Desktop Phone",
    status: "approved",
    submittedDate: "2025-01-05",
    phoneModel: "Avaya 9608",
    location: "Building 1, Room 305, Desk 12",
    justification: "New workstation setup",
  },
  {
    id: "REQ-2025-001156",
    serviceType: "Desktop Phone",
    status: "rejected",
    submittedDate: "2024-12-28",
    phoneModel: "Cisco 8841",
    location: "Building 4, Room 201, Desk 5",
    justification: "Temporary assignment",
  },
  {
    id: "REQ-2025-001089",
    serviceType: "Desktop Phone",
    status: "completed",
    submittedDate: "2024-12-20",
    phoneModel: "Standard VoIP Desk Phone",
    location: "Building 3, Room 150, Desk 7",
    justification: "Standard office phone requirement",
  },
  {
    id: "REQ-2025-001076",
    serviceType: "Desktop Phone",
    status: "pending",
    submittedDate: "2024-12-15",
    phoneModel: "Cisco 8841",
    location: "Building 2, Room 205, Desk 10",
    justification: "New employee onboarding",
  },
  {
    id: "REQ-2025-001054",
    serviceType: "Desktop Phone",
    status: "inProgress",
    submittedDate: "2024-12-10",
    phoneModel: "Cisco 7821",
    location: "Building 1, Room 420, Desk 15",
    justification: "Office expansion project",
  },
  {
    id: "REQ-2025-001032",
    serviceType: "Desktop Phone",
    status: "completed",
    submittedDate: "2024-12-05",
    phoneModel: "Avaya 9608",
    location: "Building 4, Room 310, Desk 22",
    justification: "Equipment upgrade",
  },
  {
    id: "REQ-2025-001021",
    serviceType: "Desktop Phone",
    status: "approved",
    submittedDate: "2024-11-28",
    phoneModel: "Standard VoIP Desk Phone",
    location: "Building 3, Room 180, Desk 5",
    justification: "Temporary project assignment",
  },
  {
    id: "REQ-2025-001008",
    serviceType: "Desktop Phone",
    status: "completed",
    submittedDate: "2024-11-20",
    phoneModel: "Cisco 8841",
    location: "Building 2, Room 110, Desk 8",
    justification: "Standard replacement cycle",
  },
  {
    id: "REQ-2025-000995",
    serviceType: "Desktop Phone",
    status: "inProgress",
    submittedDate: "2024-11-15",
    phoneModel: "Cisco 7821",
    location: "Building 1, Room 250, Desk 12",
    justification: "New department setup",
  },
  {
    id: "REQ-2025-000982",
    serviceType: "Desktop Phone",
    status: "pending",
    submittedDate: "2024-11-10",
    phoneModel: "Avaya 9608",
    location: "Building 4, Room 125, Desk 18",
    justification: "Relocation requirement",
  },
  {
    id: "REQ-2025-000971",
    serviceType: "Desktop Phone",
    status: "approved",
    submittedDate: "2024-11-05",
    phoneModel: "Standard VoIP Desk Phone",
    location: "Building 3, Room 220, Desk 3",
    justification: "Additional workstation",
  },
  {
    id: "REQ-2025-000958",
    serviceType: "Desktop Phone",
    status: "rejected",
    submittedDate: "2024-10-28",
    phoneModel: "Cisco 8841",
    location: "Building 2, Room 315, Desk 7",
    justification: "Duplicate request",
  },
  {
    id: "REQ-2025-000945",
    serviceType: "Desktop Phone",
    status: "completed",
    submittedDate: "2024-10-20",
    phoneModel: "Cisco 7821",
    location: "Building 1, Room 140, Desk 20",
    justification: "Standard equipment refresh",
  },
];

export default function RequestStatus() {
  const navigate = useNavigate();
  const { t } = useI18n();
  const [selectedRequest, setSelectedRequest] = useState<Request | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const getStatusBadge = (status: Request["status"]) => {
    switch (status) {
      case "pending":
        return <Badge variant="outline" className="font-open-sans">{t("requestStatus.statusPending")}</Badge>;
      case "inProgress":
        return <Badge variant="default" className="bg-warning text-warning-foreground font-open-sans">{t("requestStatus.inProgress")}</Badge>;
      case "approved":
        return <Badge variant="default" className="bg-success text-success-foreground font-open-sans">{t("requestStatus.statusApproved")}</Badge>;
      case "completed":
        return <Badge variant="default" className="bg-success text-success-foreground font-open-sans">{t("requestStatus.statusCompleted")}</Badge>;
      case "rejected":
        return <Badge variant="destructive" className="font-open-sans">{t("requestStatus.statusRejected")}</Badge>;
      default:
        return <Badge variant="outline" className="font-open-sans">{status}</Badge>;
    }
  };

  const getStatusSteps = (request: Request) => {
    type StatusType = "completed" | "active" | "pending" | "failed";
    
    const getStatus1 = (): StatusType => {
      return request.status === "pending" ? "pending" : "completed";
    };
    
    const getStatus2 = (): StatusType => {
      if (request.status === "pending") return "pending";
      if (request.status === "approved" || request.status === "completed" || request.status === "inProgress") return "completed";
      return "pending";
    };
    
    const getStatus3 = (): StatusType => {
      if (request.status === "completed" || request.status === "inProgress") return "completed";
      if (request.status === "approved") return "active";
      return "pending";
    };
    
    const getStatus4 = (): StatusType => {
      if (request.status === "completed") return "completed";
      if (request.status === "inProgress") return "active";
      return "pending";
    };

    const baseSteps = [
      {
        label: t("requestStatus.statusSteps.commanderApproval"),
        details: t("commander.name"),
        timestamp: request.status === "pending" ? "" : "15:04",
        status: getStatus1(),
      },
      {
        label: t("requestStatus.statusSteps.itsmTicketCreated"),
        details: "INC-2025-004216",
        timestamp: request.status === "pending" ? "" : "15:07",
        status: getStatus2(),
      },
      {
        label: t("requestStatus.statusSteps.warehouseAllocation"),
        details: "WH-ORD-31872",
        timestamp: request.status === "pending" || request.status === "approved" ? "" : "15:10",
        status: getStatus3(),
      },
      {
        label: t("requestStatus.statusSteps.voipProvisioning"),
        details: request.status === "completed" ? "EXT-44129 Assigned" : t("requestStatus.inProgress"),
        timestamp: request.status === "completed" ? "15:18" : "",
        status: getStatus4(),
      },
    ];

    if (request.status === "rejected") {
      return [
        {
          label: t("requestStatus.statusSteps.commanderApproval"),
          details: t("commander.name"),
          timestamp: "15:04",
          status: "failed" as StatusType,
        },
      ];
    }

    return baseSteps;
  };

  const handleViewRequest = (request: Request) => {
    setSelectedRequest(request);
    setIsDialogOpen(true);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const filteredRequests = useMemo(() => {
    if (!searchQuery.trim()) {
      return mockRequests;
    }
    
    const query = searchQuery.toLowerCase().trim();
    return mockRequests.filter((request) => {
      const searchableText = [
        request.id,
        request.serviceType,
        request.status,
        formatDate(request.submittedDate),
        request.phoneModel,
        request.location,
        request.justification,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      
      return searchableText.includes(query);
    });
  }, [searchQuery]);

  const paginatedRequests = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return filteredRequests.slice(startIndex, endIndex);
  }, [filteredRequests, currentPage]);

  const totalPages = Math.ceil(filteredRequests.length / itemsPerPage);

  // Reset to page 1 when search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  return (
    <div className="container mx-auto px-6 py-8">
      <Button
        variant="ghost"
        onClick={() => navigate("/officer/dashboard")}
        className="mb-4"
      >
        {t("requestStatus.backToDashboard")}
      </Button>

      <div className="mb-6">
        <h2 className="font-montserrat font-bold text-2xl text-charcoal mb-2">
          {t("requestStatus.title")}
        </h2>
        <p className="text-muted-foreground font-open-sans">
          {t("requestStatus.subtitle")}
        </p>
      </div>

      <Card className="p-6">
        <div className="mb-4 flex justify-end">
          <div className="relative max-w-md w-full">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder={t("requestStatus.searchPlaceholder")}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 font-open-sans"
            />
          </div>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="font-montserrat font-semibold">
                {t("requestStatus.requestId")}
              </TableHead>
              <TableHead className="font-montserrat font-semibold">
                {t("requestStatus.serviceType")}
              </TableHead>
              <TableHead className="font-montserrat font-semibold">
                {t("requestStatus.currentStatus")}
              </TableHead>
              <TableHead className="font-montserrat font-semibold">
                {t("requestStatus.submittedDate")}
              </TableHead>
              <TableHead className="font-montserrat font-semibold">
                {t("requestStatus.action")}
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedRequests.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-8 text-muted-foreground font-open-sans">
                  {searchQuery ? t("requestStatus.noResults") : t("requestStatus.noRequests")}
                </TableCell>
              </TableRow>
            ) : (
              paginatedRequests.map((request) => (
                <TableRow key={request.id} className="hover:bg-muted/50">
                  <TableCell className="font-montserrat font-semibold text-primary">
                    {request.id}
                  </TableCell>
                  <TableCell className="font-open-sans">
                    {request.serviceType}
                  </TableCell>
                  <TableCell>{getStatusBadge(request.status)}</TableCell>
                  <TableCell className="font-open-sans text-sm text-muted-foreground">
                    {formatDate(request.submittedDate)}
                  </TableCell>
                  <TableCell>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleViewRequest(request)}
                      className="font-montserrat"
                    >
                      <Eye className="h-4 w-4 mr-2" />
                      {t("requestStatus.view")}
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
        {/* {totalPages > 1 && ( */}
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
        {/* )} */}
        {filteredRequests.length > 0 && (
          <div className="mt-2 text-sm text-muted-foreground font-open-sans text-right">
            {t("requestStatus.showing")} {(currentPage - 1) * itemsPerPage + 1} - {Math.min(currentPage * itemsPerPage, filteredRequests.length)} {t("requestStatus.of")} {filteredRequests.length}
          </div>
        )}
      </Card>

      {/* Request Detail Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-montserrat font-semibold">
              {t("requestStatus.requestDetails")} - {selectedRequest?.id}
            </DialogTitle>
            <DialogDescription className="font-open-sans">
              {t("requestStatus.viewRequestDetails")}
            </DialogDescription>
          </DialogHeader>

          {selectedRequest && (
            <div className="space-y-6">
              {/* Status Cards */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="p-6 border-l-4 border-primary">
                  <p className="text-sm text-muted-foreground font-open-sans mb-1">
                    {t("requestStatus.requestId")}
                  </p>
                  <p className="font-montserrat font-semibold text-xl text-charcoal">
                    {selectedRequest.id}
                  </p>
                </Card>

                <Card className="p-6 border-l-4 border-warning">
                  <p className="text-sm text-muted-foreground font-open-sans mb-1">
                    {t("requestStatus.currentStatus")}
                  </p>
                  <div className="mt-1">{getStatusBadge(selectedRequest.status)}</div>
                </Card>

                <Card className="p-6 border-l-4 border-accent">
                  <p className="text-sm text-muted-foreground font-open-sans mb-1">
                    {t("requestStatus.serviceType")}
                  </p>
                  <p className="font-montserrat font-semibold text-xl text-charcoal">
                    {selectedRequest.serviceType}
                  </p>
                </Card>
              </div>

              {/* Status Tracker */}
              <StatusTracker steps={getStatusSteps(selectedRequest)} />

              {/* Request Details */}
              <Card className="p-6 bg-muted/50">
                <h3 className="font-montserrat font-semibold text-lg mb-4">
                  {t("requestStatus.requestDetails")}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground font-open-sans mb-1">
                      {t("requestStatus.requestor")}
                    </p>
                    <p className="font-montserrat font-semibold text-charcoal">
                      {t("officer.name")}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground font-open-sans mb-1">
                      {t("requestStatus.unit")}
                    </p>
                    <p className="font-montserrat font-semibold text-charcoal">
                      {t("officer.unit")}
                    </p>
                  </div>
                  {selectedRequest.phoneModel && (
                    <div>
                      <p className="text-xs text-muted-foreground font-open-sans mb-1">
                        {t("requestStatus.phoneModel")}
                      </p>
                      <p className="font-montserrat font-semibold text-charcoal">
                        {selectedRequest.phoneModel}
                      </p>
                    </div>
                  )}
                  {selectedRequest.location && (
                    <div>
                      <p className="text-xs text-muted-foreground font-open-sans mb-1">
                        {t("requestStatus.location")}
                      </p>
                      <p className="font-montserrat font-semibold text-charcoal">
                        {selectedRequest.location}
                      </p>
                    </div>
                  )}
                  {selectedRequest.justification && (
                    <div className="md:col-span-2">
                      <p className="text-xs text-muted-foreground font-open-sans mb-1">
                        {t("requestStatus.justification")}
                      </p>
                      <p className="font-montserrat font-semibold text-charcoal">
                        {selectedRequest.justification}
                      </p>
                    </div>
                  )}
                  <div>
                    <p className="text-xs text-muted-foreground font-open-sans mb-1">
                      {t("requestStatus.submittedDate")}
                    </p>
                    <p className="font-montserrat font-semibold text-charcoal">
                      {formatDate(selectedRequest.submittedDate)}
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
