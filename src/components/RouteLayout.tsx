import { useLocation } from "react-router-dom";
import { Layout } from "./Layout";
import { useUser } from "@/contexts/UserContext";

interface RouteLayoutProps {
  children: React.ReactNode;
}

export const RouteLayout = ({ children }: RouteLayoutProps) => {
  const location = useLocation();
  const { user } = useUser();

  // Routes that don't need header
  const noHeaderRoutes = ["/"];
  
  // Routes that need minimal footer (404 page also needs minimal, but we'll check pathname)
  const minimalFooterRoutes = ["/"];

  // Determine role based on route
  const getRoleFromRoute = (): "officer" | "commander" | undefined => {
    const pathname = location.pathname;
    if (pathname.startsWith("/officer") || 
        pathname.startsWith("/service-catalog") ||
        pathname.startsWith("/request")) {
      return "officer";
    }
    if (pathname.startsWith("/commander")) {
      return "commander";
    }
    return undefined;
  };

  // Use user's role if available, otherwise determine from route
  const role = user?.role || getRoleFromRoute();
  const showHeader = !noHeaderRoutes.includes(location.pathname);
  const footerVariant = minimalFooterRoutes.includes(location.pathname) || 
                        (location.pathname !== "/" && !role) ? "minimal" : "default";

  return (
    <Layout role={role} showHeader={showHeader} footerVariant={footerVariant}>
      {children}
    </Layout>
  );
};

