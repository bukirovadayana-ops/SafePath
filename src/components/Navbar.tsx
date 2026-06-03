import { Heart, LogOut, User as UserIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import type { User } from "@supabase/supabase-js";

interface NavbarProps {
  user: User | null;
  onSignOut: () => void;
}

export function Navbar({ user, onSignOut }: NavbarProps) {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <div className="bg-card border-b px-4 py-3">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Heart className="h-5 w-5 text-primary" />
          <span className="font-semibold">SafePath</span>
        </div>
        <div className="flex items-center gap-3">
          <LanguageSwitcher />
          {user ? (
            <>
              <div className="flex items-center gap-2 text-sm">
                <UserIcon className="h-4 w-4" />
                <span className="text-muted-foreground">{user.email}</span>
              </div>
              <Button variant="outline" size="sm" onClick={onSignOut}>
                <LogOut className="h-4 w-4 mr-2" />
                {t("nav.signOut")}
              </Button>
            </>
          ) : (
            <Button variant="outline" size="sm" onClick={() => navigate("/auth")}>
              {t("nav.signIn")}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
