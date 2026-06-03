import { useState } from "react";
import { Shield, Plane, Heart } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent } from "@/components/ui/card";
import { Navbar } from "@/components/Navbar";
import { SearchForm } from "@/components/SearchForm";
import { ClinicsSection } from "@/components/results/ClinicCard";
import { AftercareSection } from "@/components/results/AftercareCard";
import { LeadChatFlow } from "@/components/lead/LeadChatFlow";
import { useAuth } from "@/hooks/useAuth";
import { useLeadCapture } from "@/hooks/useLeadCapture";
import { supabase } from "@/integrations/supabase/client";
import type { Clinic, AftercareProvider } from "@/types";

export default function Index() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const { user, signOut } = useAuth();
  const [procedure, setProcedure] = useState("");
  const [country, setCountry] = useState("");
  const [homeCity, setHomeCity] = useState("");
  const [loading, setLoading] = useState(false);
  const [clinics, setClinics] = useState<Clinic[]>([]);
  const [aftercareProviders, setAftercareProviders] = useState<AftercareProvider[]>([]);

  const { stage, setStage, leadData, inputValue, setInputValue, handleInput, reset } =
    useLeadCapture(user);

  const handleSignOut = async () => {
    await signOut();
    toast({ title: "Signed Out", description: "You have been successfully signed out." });
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!procedure || !country || !homeCity) {
      toast({
        title: "Missing Information",
        description: "Please fill in all fields",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    setClinics([]);
    setAftercareProviders([]);

    try {
      const clinicsPrompt = `Find 3-5 highly recommended medical clinics in ${country} that specialize in ${procedure}. Return the results as a JSON object with a "clinics" array. Each clinic should have: name (string), city (string), category (string like "Dental & Cosmetic", "Orthopedic", "General Surgery"), accreditations (array of strings like ["JCI", "ISO"]), costRange (string in USD like "$5,000-$15,000"), summary (string with 2-3 sentences about strengths, languages, facilities), and website (string with the clinic's official website URL). IMPORTANT: Return ONLY valid JSON, no markdown formatting.`;

      const aftercarePrompt = `Find 3-5 verified aftercare providers in ${homeCity} that can provide post-operative care for patients who had ${procedure}. IMPORTANT: Focus on home healthcare services, private nursing agencies, medical aftercare services, and rehabilitation centers - NOT hospitals or surgical clinics. Return the results as a JSON object with a "providers" array. Each provider should have: name (string), type (string like "Private Nursing Service", "Home Healthcare Agency", "Medical Aftercare Service", "Post-Op Care Specialist"), phone (string, optional), email (string, optional), description (string with service details focusing on at-home or outpatient aftercare), rating (number, optional), and website (string with the provider's official website URL). IMPORTANT: Return ONLY valid JSON, no markdown formatting.`;

      const [clinicsResponse, aftercareResponse] = await Promise.all([
        supabase.functions.invoke("search-medical", {
          body: { prompt: clinicsPrompt, type: "clinics", procedure, country, homeCity },
        }),
        supabase.functions.invoke("search-medical", {
          body: { prompt: aftercarePrompt, type: "aftercare", procedure, country, homeCity },
        }),
      ]);

      if (clinicsResponse.error) throw new Error(clinicsResponse.error.message || "Failed to fetch clinics");
      if (aftercareResponse.error) throw new Error(aftercareResponse.error.message || "Failed to fetch aftercare providers");

      const parsedClinics = parseClinics(clinicsResponse.data);
      const parsedAftercare = parseAftercare(aftercareResponse.data);

      setClinics(parsedClinics);
      setAftercareProviders(parsedAftercare);
      setStage("askConnect");

      toast({
        title: "Results Found",
        description: `Found ${parsedClinics.length} clinics and ${parsedAftercare.length} aftercare providers`,
      });
    } catch (error) {
      if (import.meta.env.DEV) console.error("Search error:", error);
      toast({
        title: "Search Failed",
        description: "Unable to fetch results. Please check your API key and try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    reset();
    setClinics([]);
    setAftercareProviders([]);
  };

  const showResults = clinics.length > 0 || aftercareProviders.length > 0;

  return (
    <div className="min-h-screen bg-background">
      <Navbar user={user} onSignOut={handleSignOut} />

      {/* Hero */}
      <section className="bg-gradient-to-br from-primary/10 via-background to-accent/10 py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-card px-4 py-2 rounded-full mb-6 shadow-sm">
            <Shield className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-muted-foreground">Trusted Medical Travel Platform</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4">{t("hero.title")}</h1>

          <p className="text-2xl md:text-3xl font-semibold text-primary mb-6">Global care. Local recovery.</p>

          <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">{t("hero.subtitle")}</p>

          <Card className="max-w-3xl mx-auto shadow-lg">
            <CardContent className="pt-6">
              <SearchForm
                procedure={procedure}
                country={country}
                homeCity={homeCity}
                loading={loading}
                onProcedureChange={setProcedure}
                onCountryChange={setCountry}
                onHomeCityChange={setHomeCity}
                onSubmit={handleSearch}
              />
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4 border-b">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <FeatureCard icon={<Plane className="h-6 w-6 text-primary" />} bg="bg-primary/10" title="Verified Clinics" description="Access accredited medical facilities worldwide" />
          <FeatureCard icon={<Heart className="h-6 w-6 text-accent" />} bg="bg-accent/10" title="Local Aftercare" description="Find trusted post-operative care near you" />
          <FeatureCard icon={<Shield className="h-6 w-6 text-primary" />} bg="bg-primary/10" title="Transparent Pricing" description="Clear cost estimates before you travel" />
        </div>
      </section>

      {/* Results */}
      {showResults && (
        <section className="py-16 px-4 bg-muted/30">
          <div className="max-w-6xl mx-auto">
            <LeadChatFlow
              stage={stage}
              leadData={leadData}
              inputValue={inputValue}
              onInputChange={setInputValue}
              onInput={handleInput}
              onDeclineConnect={() => setStage("results")}
              onReset={handleReset}
            />
            <ClinicsSection clinics={clinics} />
            <AftercareSection providers={aftercareProviders} homeCity={homeCity} />
          </div>
        </section>
      )}
    </div>
  );
}

function FeatureCard({
  icon,
  bg,
  title,
  description,
}: {
  icon: React.ReactNode;
  bg: string;
  title: string;
  description: string;
}) {
  return (
    <div className="text-center">
      <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full ${bg} mb-4`}>{icon}</div>
      <h3 className="font-semibold mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  );
}

// ── parse helpers ──────────────────────────────────────────────

function stripMarkdownFences(content: string): string {
  return content.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
}

function parseClinics(data: Record<string, unknown>): Clinic[] {
  const content = (data as { choices: { message: { content: string } }[] }).choices[0].message.content;
  const json = JSON.parse(stripMarkdownFences(content));
  return (json.clinics as Omit<Clinic, "citations">[]).map((c) => ({
    ...c,
    citations: (data.citations as string[]) || [],
  }));
}

function parseAftercare(data: Record<string, unknown>): AftercareProvider[] {
  const content = (data as { choices: { message: { content: string } }[] }).choices[0].message.content;
  const json = JSON.parse(stripMarkdownFences(content));
  return (json.providers as Omit<AftercareProvider, "citations">[]).map((p) => ({
    ...p,
    citations: (data.citations as string[]) || [],
  }));
}
