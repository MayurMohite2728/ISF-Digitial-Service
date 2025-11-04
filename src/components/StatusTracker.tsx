import { AlertCircle } from "lucide-react";
import { Card } from "@/components/ui/card";
import { useI18n } from "@/contexts/I18nContext";

interface StatusStep {
  label: string;
  details: string;
  timestamp: string;
  status: "completed" | "active" | "pending" | "failed";
}

interface StatusTrackerProps {
  steps: StatusStep[];
}

export const StatusTracker = ({ steps }: StatusTrackerProps) => {
  const { t, dir } = useI18n();
  
  const getStatusEmoji = (status: StatusStep["status"]) => {
    switch (status) {
      case "completed":
        return "✔";
      case "active":
        return "🟡";
      case "failed":
        return <AlertCircle className="w-5 h-5 text-destructive" />;
      default:
        return <div className="w-5 h-5 rounded-full border-2 border-primary" />;
    }
  };

  const getStatusColor = (status: StatusStep["status"]) => {
    switch (status) {
      case "completed":
        return "border-success bg-success/5";
      case "active":
        return "border-warning bg-warning/5";
      case "failed":
        return "border-destructive bg-destructive/5";
      default:
        return "border-primary bg-primary/5";
    }
  };

  const formatStepText = (step: StatusStep) => {
    if (step.status === "failed") {
      return `${step.label} — ${step.details}${step.timestamp ? ` — ${step.timestamp}` : ""}`;
    }
    if (step.status === "pending") {
      return `${step.label} — ${step.details}${step.timestamp ? ` — ${step.timestamp}` : ""}`;
    }
    if (step.status === "active" && !step.timestamp) {
      return `${step.label} — ${step.details}`;
    }
    return `${step.label} — ${step.details} — ${step.timestamp}`;
  };

  return (
    <Card className="p-6" dir={dir}>
      <h3 className="font-montserrat font-semibold text-lg mb-6">{t("requestStatus.title")}</h3>
      <div className="space-y-4">
        {steps.map((step, index) => (
          <div key={index} className="relative">
            <div className={`flex items-start gap-4 p-4 rounded ${dir === "rtl" ? "border-r-4" : "border-l-4"} ${getStatusColor(step.status)}`}>
              <div className="mt-1 flex items-center justify-center w-6 h-6">
                {typeof getStatusEmoji(step.status) === "string" ? (
                  <span className="text-lg">{getStatusEmoji(step.status)}</span>
                ) : (
                  getStatusEmoji(step.status)
                )}
              </div>
              <div className="flex-1">
                <p className="font-montserrat font-semibold text-charcoal">{formatStepText(step)}</p>
              </div>
            </div>
            {index < steps.length - 1 && (
              <div className={`h-6 w-0.5 bg-border ${dir === "rtl" ? "mr-[30px]" : "ml-[30px]"}`} />
            )}
          </div>
        ))}
      </div>
    </Card>
  );
};
