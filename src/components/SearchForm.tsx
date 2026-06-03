import { Search } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { POPULAR_PROCEDURES, POPULAR_DESTINATIONS } from "@/data/procedures";
import { POPULAR_CITIES } from "@/data/cities";

interface SearchFormProps {
  procedure: string;
  country: string;
  homeCity: string;
  loading: boolean;
  onProcedureChange: (value: string) => void;
  onCountryChange: (value: string) => void;
  onHomeCityChange: (value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export function SearchForm({
  procedure,
  country,
  homeCity,
  loading,
  onProcedureChange,
  onCountryChange,
  onHomeCityChange,
  onSubmit,
}: SearchFormProps) {
  const { t } = useTranslation();

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label htmlFor="procedure">{t("search.procedure")}</Label>
          <Input
            id="procedure"
            placeholder={t("search.procedurePlaceholder")}
            value={procedure}
            onChange={(e) => onProcedureChange(e.target.value)}
            list="procedures"
          />
          <datalist id="procedures">
            {POPULAR_PROCEDURES.map((proc) => (
              <option key={proc} value={proc} />
            ))}
          </datalist>
        </div>

        <div className="space-y-2">
          <Label htmlFor="country">{t("search.country")}</Label>
          <Select value={country} onValueChange={onCountryChange}>
            <SelectTrigger id="country">
              <SelectValue placeholder={t("search.countryPlaceholder")} />
            </SelectTrigger>
            <SelectContent>
              {POPULAR_DESTINATIONS.map((dest) => (
                <SelectItem key={dest} value={dest}>
                  {dest}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="homeCity">{t("search.homeCity")}</Label>
          <Input
            id="homeCity"
            placeholder={t("search.homeCityPlaceholder")}
            value={homeCity}
            onChange={(e) => onHomeCityChange(e.target.value)}
            list="cities"
          />
          <datalist id="cities">
            {POPULAR_CITIES.map((city) => (
              <option key={city} value={city} />
            ))}
          </datalist>
        </div>
      </div>

      <Button type="submit" size="lg" className="w-full" disabled={loading}>
        <Search className="mr-2 h-5 w-5" />
        {loading ? t("search.searching") : t("search.searchButton")}
      </Button>
    </form>
  );
}
