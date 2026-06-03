import { useState } from "react";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { emailSchema, generateLeadId } from "@/lib/validators";
import type { ConversationStage, LeadData } from "@/types";
import type { User } from "@supabase/supabase-js";

const emptyLead: LeadData = {
  name: "",
  email: "",
  location: "",
  procedure: "",
  consent: false,
  leadId: "",
};

export function useLeadCapture(user: User | null) {
  const { toast } = useToast();
  const [stage, setStage] = useState<ConversationStage>("initial");
  const [leadData, setLeadData] = useState<LeadData>(emptyLead);
  const [inputValue, setInputValue] = useState("");

  const reset = () => {
    setStage("initial");
    setLeadData(emptyLead);
    setInputValue("");
  };

  const handleInput = (value: string) => {
    setInputValue("");

    switch (stage) {
      case "askConnect":
        if (value.toLowerCase().includes("yes") || value.toLowerCase().includes("connect")) {
          setStage("collectingName");
        } else {
          setStage("results");
        }
        break;

      case "collectingName":
        setLeadData((prev) => ({ ...prev, name: value }));
        setStage("collectingEmail");
        break;

      case "collectingEmail":
        try {
          const validatedEmail = emailSchema.parse(value);
          setLeadData((prev) => ({ ...prev, email: validatedEmail }));
          setStage("collectingLocation");
        } catch (error) {
          if (error instanceof z.ZodError) {
            toast({
              title: "Invalid Email",
              description: error.errors[0].message,
              variant: "destructive",
            });
          }
        }
        break;

      case "collectingLocation":
        setLeadData((prev) => ({ ...prev, location: value }));
        setStage("collectingProcedure");
        break;

      case "collectingProcedure":
        setLeadData((prev) => ({ ...prev, procedure: value }));
        setStage("collectingConsent");
        break;

      case "collectingConsent": {
        const agreed =
          value.toLowerCase().includes("yes") ||
          value.toLowerCase().includes("agree") ||
          value.toLowerCase().includes("confirm");

        if (!agreed) {
          toast({
            title: "Consent Required",
            description: "We need your consent to connect you with clinics",
            variant: "destructive",
          });
          break;
        }

        const newLeadId = generateLeadId();

        supabase
          .from("leads")
          .insert({
            lead_id: newLeadId,
            user_id: user?.id ?? null,
            name: leadData.name,
            email: leadData.email,
            location: leadData.location,
            procedure: leadData.procedure,
            consent_given: true,
            user_agent: navigator.userAgent,
          })
          .then(({ error }) => {
            if (error && import.meta.env.DEV) {
              console.error("Lead storage error code:", error.code);
            }
            if (error) {
              toast({
                title: "Unable to Save",
                description: "Please check your connection and try again.",
                variant: "destructive",
              });
            }
          });

        setLeadData((prev) => ({ ...prev, consent: true, leadId: newLeadId }));
        setStage("summary");
        break;
      }

      default:
        break;
    }
  };

  return { stage, setStage, leadData, inputValue, setInputValue, handleInput, reset };
}
