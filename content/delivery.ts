import type { DeliveryModel } from "./types";

// Flexible Talent & Delivery (T-03): the four approved delivery models.

export const deliveryModels: DeliveryModel[] = [
  {
    slug: "fractional-experts",
    name: "Fractional Experts",
    icon: "badge-check",
    description:
      "Senior specialists, such as an automation architect or AI lead, for part of the week or a defined project.",
  },
  {
    slug: "capability-pods",
    name: "Capability Pods",
    icon: "workflow",
    description:
      "A small, cross-functional TalentXM team formed around one business outcome. It plugs into your tools, routines and priorities, and forward-deployed pods work embedded alongside your own team.",
  },
  {
    slug: "dedicated-delivery-teams",
    name: "Dedicated Delivery Teams",
    icon: "users",
    description: "A full team assigned to your program for steady build and delivery capacity.",
  },
  {
    slug: "managed-capability",
    name: "Managed Capability",
    icon: "server",
    description:
      "We own and run a function, such as agent operations or integration support, against agreed outcomes.",
  },
];
