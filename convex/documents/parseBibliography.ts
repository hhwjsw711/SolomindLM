import { v } from "convex/values";
import { action } from "../_generated/server";
import { unauthenticatedError } from "../_lib/serviceErrors";
import { BibliographyParserService } from "../_services/extraction/BibliographyParserService";
import { getAuthUserId } from "../auth";
import { resolvedPaperRecordValidator } from "./paperRecord";

export const parseBibliography = action({
  args: {
    content: v.string(),
    format: v.optional(v.union(v.literal("auto"), v.literal("bibtex"), v.literal("ris"))),
  },
  returns: v.object({
    papers: v.array(resolvedPaperRecordValidator),
    stats: v.object({
      total: v.number(),
      withDoi: v.number(),
      withoutDoi: v.number(),
      malformed: v.number(),
    }),
    warnings: v.optional(v.array(v.string())),
  }),
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw unauthenticatedError();
    const service = new BibliographyParserService();
    return service.parse(args.content, args.format ?? "auto");
  },
});
