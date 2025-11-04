import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { useI18n } from "@/contexts/I18nContext";
import { useUser } from "@/contexts/UserContext";
import emblem from "@/assets/lekhwiya-logo.jpg";

export default function Login() {
  const navigate = useNavigate();
  const { t, language, setLanguage } = useI18n();
  const { login } = useUser();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"officer" | "commander">("officer");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    login(username || (role === "officer" ? t("officer.name") : t("commander.name")), role);
    if (role === "officer") {
      navigate("/officer/dashboard");
    } else {
      navigate("/commander/dashboard");
    }
  };

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "ar" : "en");
  };

  return (
    <div className="flex-1 flex items-center justify-center p-6 w-full h-full">
      <Card className="w-full max-w-md p-8">
        <div className="flex flex-col items-center mb-8">
          <img src={emblem} alt="Lekhwiya" className="h-24 w-24 object-contain mb-4" />
          <h1 className="font-montserrat font-bold text-2xl text-charcoal text-center">
            {t("common.appName")}
          </h1>
          <p className="text-muted-foreground font-open-sans text-sm mt-2 text-center">
            {t("common.appSubtitle")}
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="username" className="font-montserrat font-semibold">
              {t("common.username")}
            </Label>
            <Input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder={t("common.enterUsername")}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" className="font-montserrat font-semibold">
              {t("common.password")}
            </Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={t("common.enterPassword")}
              required
            />
          </div>

          <div className="space-y-2">
            <Label className="font-montserrat font-semibold">{t("common.loginAs")}</Label>
            <div className="flex gap-4">
              <Button
                type="button"
                variant={role === "officer" ? "default" : "outline"}
                onClick={() => setRole("officer")}
                className="flex-1"
              >
                {t("common.officer")}
              </Button>
              <Button
                type="button"
                variant={role === "commander" ? "default" : "outline"}
                onClick={() => setRole("commander")}
                className="flex-1"
              >
                {t("common.commander")}
              </Button>
            </div>
          </div>

          <Button type="submit" className="w-full font-montserrat font-semibold">
            {t("common.signIn")}
          </Button>
        </form>

        <div className="mt-4 text-center">
          <p className="text-xs text-muted-foreground font-open-sans">
            {t("login.agreeToTerms")}{" "}
            <a
              href="#"
              className="text-primary hover:underline font-medium"
              onClick={(e) => {
                e.preventDefault();
                // TODO: Navigate to terms page or open terms modal
              }}
            >
              {t("login.termsOfService")}
            </a>{" "}
            {t("login.and")}{" "}
            <a
              href="#"
              className="text-primary hover:underline font-medium"
              onClick={(e) => {
                e.preventDefault();
                // TODO: Navigate to privacy page or open privacy modal
              }}
            >
              {t("login.privacyPolicy")}
            </a>
          </p>
        </div>

        <div className="mt-6 text-center">
          <Button
            variant="ghost"
            size="sm"
            className="text-xs"
            onClick={toggleLanguage}
          >
            {language === "en" ? "EN | AR" : "AR | EN"}
          </Button>
        </div>
      </Card>
    </div>
  );
}
