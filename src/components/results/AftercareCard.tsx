import { Phone, Mail, ExternalLink, Star, Heart } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TruncatedMarkdown } from "@/components/TruncatedMarkdown";
import { validateUrl } from "@/lib/validators";
import type { AftercareProvider } from "@/types";

interface AftercareCardProps {
  provider: AftercareProvider;
}

export function AftercareCard({ provider }: AftercareCardProps) {
  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-xl mb-2">{provider.name}</CardTitle>
            <div className="inline-block bg-accent/10 text-accent px-3 py-1 rounded-full text-xs font-medium mb-3">
              {provider.type}
            </div>
          </div>
          {provider.rating && (
            <div className="flex items-center gap-1 bg-primary/10 px-2 py-1 rounded">
              <Star className="h-4 w-4 fill-primary text-primary" />
              <span className="text-sm font-semibold text-primary">{provider.rating}</span>
            </div>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="space-y-2">
          {provider.phone && (
            <div className="flex items-center gap-2 text-sm">
              <Phone className="h-4 w-4 text-muted-foreground" />
              <a href={`tel:${provider.phone}`} className="text-primary hover:underline">
                {provider.phone}
              </a>
            </div>
          )}
          {provider.email && (
            <div className="flex items-center gap-2 text-sm">
              <Mail className="h-4 w-4 text-muted-foreground" />
              <a href={`mailto:${provider.email}`} className="text-primary hover:underline">
                {provider.email}
              </a>
            </div>
          )}
        </div>

        <div>
          <h4 className="font-semibold text-sm mb-1">Services</h4>
          <TruncatedMarkdown content={provider.description} maxLength={200} />
        </div>

        <div className="flex items-center gap-4 flex-wrap">
          {provider.website && validateUrl(provider.website) && (
            <a
              href={validateUrl(provider.website)!}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm text-primary hover:underline font-medium"
            >
              <ExternalLink className="h-4 w-4" />
              Visit Website
            </a>
          )}

          {provider.citations && provider.citations.length > 0 && (
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">Sources:</span>
              {provider.citations.slice(0, 3).map((citation, i) => {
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

interface AftercareSectionProps {
  providers: AftercareProvider[];
  homeCity: string;
}

export function AftercareSection({ providers, homeCity }: AftercareSectionProps) {
  if (providers.length === 0) return null;
  return (
    <div>
      <h2 className="text-3xl font-bold mb-8 flex items-center gap-2">
        <Heart className="h-8 w-8 text-accent" />
        Local Aftercare in {homeCity}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {providers.map((provider, index) => (
          <AftercareCard key={index} provider={provider} />
        ))}
      </div>
    </div>
  );
}
