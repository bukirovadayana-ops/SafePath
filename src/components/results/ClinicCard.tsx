import { MapPin, ExternalLink, Plane } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TruncatedMarkdown } from "@/components/TruncatedMarkdown";
import { validateUrl } from "@/lib/validators";
import type { Clinic } from "@/types";

interface ClinicCardProps {
  clinic: Clinic;
}

export function ClinicCard({ clinic }: ClinicCardProps) {
  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-xl mb-2">{clinic.name}</CardTitle>
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
              <MapPin className="h-4 w-4" />
              {clinic.city}{clinic.country && ` ${clinic.country}`}
            </div>
            <div className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-medium">
              {clinic.category}
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div>
          <h4 className="font-semibold text-sm mb-2">Accreditations</h4>
          <div className="flex gap-2 flex-wrap">
            {clinic.accreditations.map((acc, i) => (
              <span key={i} className="bg-accent/10 text-accent px-2 py-1 rounded text-xs font-medium">
                {acc}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-semibold text-sm mb-1">Estimated Cost</h4>
          <p className="text-primary font-semibold">{clinic.costRange}</p>
        </div>

        <div>
          <h4 className="font-semibold text-sm mb-1">Summary</h4>
          <TruncatedMarkdown content={clinic.summary} maxLength={200} />
        </div>

        <div className="flex items-center gap-4 flex-wrap">
          {clinic.website && validateUrl(clinic.website) && (
            <a
              href={validateUrl(clinic.website)!}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm text-primary hover:underline font-medium"
            >
              <ExternalLink className="h-4 w-4" />
              Visit Website
            </a>
          )}

          {clinic.citations && clinic.citations.length > 0 && (
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">Sources:</span>
              {clinic.citations.slice(0, 3).map((citation, i) => {
                const validUrl = validateUrl(citation);
                return validUrl ? (
                  <a
                    key={i}
                    href={validUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-primary hover:underline"
                  >
                    [{i + 1}]
                  </a>
                ) : null;
              })}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

interface ClinicsSectionProps {
  clinics: Clinic[];
}

export function ClinicsSection({ clinics }: ClinicsSectionProps) {
  if (clinics.length === 0) return null;
  return (
    <div className="mb-16">
      <h2 className="text-3xl font-bold mb-8 flex items-center gap-2">
        <Plane className="h-8 w-8 text-primary" />
        Recommended Clinics Abroad
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {clinics.map((clinic, index) => (
          <ClinicCard key={index} clinic={clinic} />
        ))}
      </div>
    </div>
  );
}
