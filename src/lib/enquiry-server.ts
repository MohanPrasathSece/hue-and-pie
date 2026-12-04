import { createServerFn } from "@tanstack/react-start";
import { sendEnquiryViaSmtp, type EnquiryPayload, type SmtpResult } from "./smtp-mailer";

export const submitEnquiryServerFn = createServerFn({ method: "POST" })
  .validator((data: EnquiryPayload) => data)
  .handler(async ({ data }): Promise<SmtpResult> => {
    return await sendEnquiryViaSmtp(data);
  });
