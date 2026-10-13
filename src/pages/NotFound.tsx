import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const location = useLocation();
  const { t } = useTranslation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-grid px-6">
      <div className="text-center">
        <p className="font-mono text-sm text-primary text-glow">&gt; 404_not_found</p>
        <h1 className="mt-2 font-display text-6xl font-bold text-foreground">404</h1>
        <p className="mt-4 text-lg text-muted-foreground">{t("notFound.message")}</p>
        {/* Link (et non <a href="/">) : le site tourne sous HashRouter sur GitHub Pages */}
        <Button asChild variant="outline" className="mt-8">
          <Link to="/">{t("notFound.home")}</Link>
        </Button>
      </div>
    </div>
  );
};

export default NotFound;
