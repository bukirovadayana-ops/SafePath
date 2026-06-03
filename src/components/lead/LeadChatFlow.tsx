import { Heart, Mail, MapPin, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ConversationStage, LeadData } from "@/types";

interface LeadChatFlowProps {
  stage: ConversationStage;
  leadData: LeadData;
  inputValue: string;
  onInputChange: (value: string) => void;
  onInput: (value: string) => void;
  onDeclineConnect: () => void;
  onReset: () => void;
}

function StepInput({
  label,
  placeholder,
  type = "text",
  inputValue,
  onInputChange,
  onInput,
}: {
  label: string;
  placeholder: string;
  type?: string;
  inputValue: string;
  onInputChange: (v: string) => void;
  onInput: (v: string) => void;
}) {
  return (
    <div className="space-y-4">
      <Label className="text-lg">{label}</Label>
      <div className="flex gap-3">
        <Input
          type={type}
          placeholder={placeholder}
          value={inputValue}
          onChange={(e) => onInputChange(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && inputValue.trim() && onInput(inputValue)}
        />
        <Button onClick={() => inputValue.trim() && onInput(inputValue)}>Next</Button>
      </div>
    </div>
  );
}

export function LeadChatFlow({
  stage,
  leadData,
  inputValue,
  onInputChange,
  onInput,
  onDeclineConnect,
  onReset,
}: LeadChatFlowProps) {
  if (stage === "initial" || stage === "results") return null;

  return (
    <Card className="mb-8 border-primary/20 shadow-lg">
      <CardHeader className="bg-primary/5">
        <CardTitle className="flex items-center gap-2">
          <Heart className="h-5 w-5 text-primary" />
          SafePath Assistant
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-6">
        {stage === "askConnect" && (
          <div className="space-y-4">
            <p className="text-lg">
              Would you like us to connect you with one of these clinics to receive a quote or consultation?
            </p>
            <div className="flex gap-3">
              <Button onClick={() => onInput("yes")}>Yes, Connect Me</Button>
              <Button variant="outline" onClick={onDeclineConnect}>Not Right Now</Button>
            </div>
          </div>
        )}

        {stage === "collectingName" && (
          <StepInput
            label="Please provide your full name:"
            placeholder="John Doe"
            inputValue={inputValue}
            onInputChange={onInputChange}
            onInput={onInput}
          />
        )}

        {stage === "collectingEmail" && (
          <StepInput
            label="What's your email address?"
            placeholder="john@example.com"
            type="email"
            inputValue={inputValue}
            onInputChange={onInputChange}
            onInput={onInput}
          />
        )}

        {stage === "collectingLocation" && (
          <StepInput
            label="Where is your home city or country?"
            placeholder="London, UK"
            inputValue={inputValue}
            onInputChange={onInputChange}
            onInput={onInput}
          />
        )}

        {stage === "collectingProcedure" && (
          <StepInput
            label="What procedure are you interested in?"
            placeholder="Hair Transplant"
            inputValue={inputValue}
            onInputChange={onInputChange}
            onInput={onInput}
          />
        )}

        {stage === "collectingConsent" && (
          <div className="space-y-4">
            <div className="p-4 bg-muted rounded-lg">
              <p className="font-medium mb-2">Consent Confirmation</p>
              <p className="text-sm text-muted-foreground">
                I agree for SafePath to securely share my details with verified partner clinics for quote or contact purposes.
              </p>
            </div>
            <div className="flex gap-3">
              <Button onClick={() => onInput("yes")}>I Agree</Button>
              <Button variant="outline" onClick={onReset}>Cancel</Button>
            </div>
          </div>
        )}

        {stage === "summary" && (
          <div className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold">Lead Summary</h3>
              <div className="grid gap-3 p-4 bg-muted rounded-lg">
                <div className="flex items-start gap-2">
                  <span className="font-medium min-w-[120px]">Name:</span>
                  <span>{leadData.name}</span>
                </div>
                <div className="flex items-start gap-2">
                  <Mail className="h-4 w-4 mt-1 text-muted-foreground" />
                  <span className="font-medium min-w-[110px]">Email:</span>
                  <span>{leadData.email}</span>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 mt-1 text-muted-foreground" />
                  <span className="font-medium min-w-[110px]">Location:</span>
                  <span>{leadData.location}</span>
                </div>
                <div className="flex items-start gap-2">
                  <Heart className="h-4 w-4 mt-1 text-muted-foreground" />
                  <span className="font-medium min-w-[110px]">Procedure:</span>
                  <span>{leadData.procedure}</span>
                </div>
                <div className="flex items-start gap-2">
                  <Shield className="h-4 w-4 mt-1 text-muted-foreground" />
                  <span className="font-medium min-w-[110px]">Consent:</span>
                  <span className="text-green-600 font-medium">Confirmed</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="font-medium min-w-[120px]">Lead ID:</span>
                  <span className="font-mono text-sm">{leadData.leadId}</span>
                </div>
              </div>
            </div>

            <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
              <p className="mb-4">
                Thank you! Your information has been saved. We'll forward your inquiry to verified partner clinics, and you'll receive a reply within 1–2 business days.
              </p>
              <Button onClick={onReset} className="w-full">Start New Search</Button>
            </div>
          </div>
        )}

        <div className="mt-6 pt-4 border-t text-xs text-muted-foreground">
          All information is for general informational purposes only and not medical advice.
        </div>
      </CardContent>
    </Card>
  );
}
