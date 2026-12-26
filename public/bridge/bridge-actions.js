// The actions Lumen Home Services shares with other agent sites, through its action
// bridge. When another site's assistant runs the lumen_desk network, the bridge loads
// this file in a hidden frame on this site's origin. Only the names in the manifest's
// "actions.agentTools" reach a partner's agents.
//
// Shared: the public business facts only (the same data the public page shows). No visit
// request can be checked or sent from another site: personal details stay on this
// site's own page, and the assistant points the visitor there.
import { businessInfo } from "../js/lumen-desk.js";

class BridgeActions {
  /**
   * Every site on the web may read these facts: they are what the public page shows.
   */
  static EVERY_SITE = ["*"];

  static registerActions(actions) {
    actions.register(BridgeActions.businessInfoAction());
  }

  static businessInfoAction() {
    return {
      // Same name and input as the page's own action, so the instructions fit both.
      name: "get_business_info",
      description:
        "Read Lumen Home Services' public facts: services (ids, names and descriptions in English and Turkish), service area, opening hours, phone and email, time slots, how a visit request works, today's date, the next 14 days with weekdays and the last bookable date. Changes nothing. Call it before answering about services, hours or dates. Visit requests are sent only on the site's own page.",
      effect: "read",
      availability: "bridge",
      callerOrigins: BridgeActions.EVERY_SITE,
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: BridgeActions.readState,
    };
  }

  static readState() {
    return { ...businessInfo(), bookingPage: new URL("../en#booking", import.meta.url).href };
  }
}

export const registerActions = BridgeActions.registerActions;
