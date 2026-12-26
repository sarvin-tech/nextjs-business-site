// Registers the Lumen Home Services page operations with the agent runtime.
// agent-manifest.json loads this module through "actions.module". Only the names in
// "actions.agentTools" become model tools, called website_<name>.
//
// The operations live in src/lib/agent/desk.ts, bundled to js/lumen-desk.js by
// scripts/build-agent.mjs. The page's own booking form calls the same functions, so the
// assistant and the form follow one set of rules (the Zod schema the API route also uses).
import {
  checkBookingRequest,
  pageState,
  serviceIds,
  slotIds,
  submitBookingRequest,
} from "./js/lumen-desk.js";

const BOOKING_PROPERTIES = {
  name: {
    type: "string",
    maxLength: 100,
    description: "The visitor's full name, as they gave it.",
  },
  phone: {
    type: "string",
    maxLength: 40,
    description: "The visitor's phone number, as they gave it, such as +90 532 111 22 33.",
  },
  email: {
    type: "string",
    maxLength: 200,
    description: "Optional email the visitor gave. Leave out if they gave none.",
  },
  service: {
    type: "string",
    enum: serviceIds(),
    description: "Service id from website_get_business_info.",
  },
  date: {
    type: "string",
    maxLength: 20,
    description: "Preferred day as YYYY-MM-DD, worked out from the dates in website_get_business_info.",
  },
  slot: {
    type: "string",
    enum: slotIds(),
    description: "Preferred time slot id from website_get_business_info.",
  },
  message: {
    type: "string",
    maxLength: 1200,
    description: "Optional short description of the problem, in the visitor's words.",
  },
  consent: {
    type: "boolean",
    description: "true only if the visitor said yes to being contacted about this request.",
  },
};

const BOOKING_REQUIRED = ["name", "phone", "service", "date", "slot", "consent"];

/**
 * Describes the site's operations as actions the agents can call.
 */
class SiteActions {
  /**
   * Register every site action with the runtime.
   *
   * :param actions: The runtime registry facade with a register(definition) method.
   */
  static registerActions(actions) {
    actions.register(SiteActions.businessInfoAction());
    actions.register(SiteActions.checkAction());
    actions.register(SiteActions.submitAction());
  }

  static businessInfoAction() {
    return {
      name: "get_business_info",
      description:
        "Read Lumen Home Services' public facts: services (ids, names and descriptions in English and Turkish), service area, opening hours, phone and email, time slots, how a visit request works, today's date, the next 14 days with weekdays, the last bookable date, and the request this visitor already sent from this page, if any. Changes nothing. Call it before answering about services, hours, dates or a request, and again in each turn that needs it.",
      effect: "read",
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: SiteActions.readState,
    };
  }

  static readState() {
    return pageState();
  }

  static checkAction() {
    return {
      name: "check_booking_request",
      description:
        "Check a visit request with the site's own rules without sending it. Returns ok true with a readable summary, or ok false with the reason per field. Changes nothing. Use it to tell the visitor what is missing or wrong before sending.",
      effect: "read",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: BOOKING_REQUIRED,
        properties: BOOKING_PROPERTIES,
      },
      execute: SiteActions.check,
    };
  }

  static check(args) {
    return checkBookingRequest(args);
  }

  static submitAction() {
    return {
      name: "submit_booking_request",
      description:
        "Send a visit request to Lumen Home Services, exactly as the page's booking form does. Call it only after the visitor gave their name, phone, service, day and time slot and agreed to be contacted. The browser shows the visitor the details and asks them to confirm. Returns a reference such as REQ-261229-AB12 on success, or ok false with the site's reason, in which case nothing was sent. It is a request, not a confirmed appointment: the business calls back to confirm the time and a price range.",
      effect: "irreversible",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: BOOKING_REQUIRED,
        properties: BOOKING_PROPERTIES,
      },
      execute: SiteActions.submit,
    };
  }

  static submit(args) {
    return submitBookingRequest(args, { source: "assistant" });
  }
}

// The runtime calls the module's registerActions export.
export const registerActions = SiteActions.registerActions;
