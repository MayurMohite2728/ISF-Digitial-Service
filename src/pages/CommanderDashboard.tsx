import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useI18n } from "@/contexts/I18nContext";
import { FileText, Clock, CheckCircle, AlertCircle } from "lucide-react";

export default function CommanderDashboard() {
  const navigate = useNavigate();
  const { t } = useI18n();

  return (
    <div className="container mx-auto px-6 py-8">
        <div className="mb-8">
          <h2 className="font-montserrat font-bold text-3xl text-charcoal mb-2">
            {t("commander.dashboard.title")}
          </h2>
          <p className="text-muted-foreground font-open-sans">
            {t("commander.dashboard.subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="p-6 border-l-4 border-warning">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground font-open-sans mb-1">
                  {t("commander.dashboard.pendingApprovals")}
                </p>
                <p className="text-3xl font-montserrat font-bold text-charcoal">5</p>
              </div>
              <Clock className="w-8 h-8 text-warning" />
            </div>
          </Card>

          <Card className="p-6 border-l-4 border-primary">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground font-open-sans mb-1">{t("commander.dashboard.totalRequests")}</p>
                <p className="text-3xl font-montserrat font-bold text-charcoal">47</p>
              </div>
              <FileText className="w-8 h-8 text-primary" />
            </div>
          </Card>

          <Card className="p-6 border-l-4 border-success">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground font-open-sans mb-1">{t("commander.dashboard.approvedToday")}</p>
                <p className="text-3xl font-montserrat font-bold text-charcoal">12</p>
              </div>
              <CheckCircle className="w-8 h-8 text-success" />
            </div>
          </Card>

          <Card className="p-6 border-l-4 border-destructive">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground font-open-sans mb-1">{t("commander.dashboard.rejected")}</p>
                <p className="text-3xl font-montserrat font-bold text-charcoal">2</p>
              </div>
              <AlertCircle className="w-8 h-8 text-destructive" />
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6 bg-gradient-to-br from-warning to-warning/80 text-charcoal">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-montserrat font-semibold text-xl mb-2">
                  {t("commander.dashboard.pendingApprovals")}
                </h3>
                <p className="font-open-sans text-charcoal/80">
                  {t("commander.dashboard.requiresAttention")}
                </p>
              </div>
              <div className="w-12 h-12 bg-charcoal/10 rounded-full flex items-center justify-center">
                <span className="font-montserrat font-bold text-2xl">5</span>
              </div>
            </div>
            <Button
              onClick={() => navigate("/commander/approvals")}
              className="w-full bg-charcoal text-primary-foreground hover:bg-charcoal/90 font-montserrat font-semibold"
            >
              {t("commander.dashboard.reviewApprovals")}
            </Button>
          </Card>

          <Card className="p-6">
            <h3 className="font-montserrat font-semibold text-xl mb-6">{t("commander.dashboard.recentDecisions")}</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-4 pb-4 border-b">
                <div className="w-2 h-2 rounded-full bg-success mt-2" />
                <div className="flex-1">
                  <p className="font-montserrat font-semibold text-charcoal">
                    {t("activities.desktopPhoneApprovedCommander")}
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    {t("officer.name")} - REQ-2025-001247
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">15 {t("activities.minutesAgo").replace("{{count}}", "15")}</p>
                </div>
              </div>
              <div className="flex items-start gap-4 pb-4 border-b">
                <div className="w-2 h-2 rounded-full bg-success mt-2" />
                <div className="flex-1">
                  <p className="font-montserrat font-semibold text-charcoal">
                    {t("activities.networkAccessApproved")}
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Sgt. Khalifa Al-Thani - REQ-2025-001246
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">{t("activities.hourAgoOne")}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-2 h-2 rounded-full bg-destructive mt-2" />
                <div className="flex-1">
                  <p className="font-montserrat font-semibold text-charcoal">
                    {t("activities.laptopRequestRejected")}
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Cpl. Mohammed Al-Mansoori - REQ-2025-001245
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">2 {t("activities.hourAgo").replace("{{count}}", "2")}</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
  );
}
