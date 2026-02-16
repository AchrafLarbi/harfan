import {
  landingPageContent,
  allPlans,
  plansByCategory,
} from "../data/staticData";

// Landing Page Content Services — returns static data
export const contentService = {
  getLandingPageContent: async () => {
    return { ...landingPageContent };
  },

  getAboutContent: async () => {
    return { ...landingPageContent.about };
  },

  getPlansContent: async () => {
    return { ...landingPageContent.plans_section };
  },

  getPlansByCategory: async () => {
    return {
      regular: [...plansByCategory.regular],
      special: [...plansByCategory.special],
    };
  },

  getAllPlans: async () => {
    return [...allPlans];
  },

  // Admin CRUD — work on the in-memory array
  updateLandingPageSection: async (sectionId, data, _token) => {
    return { id: sectionId, ...data };
  },

  updatePlan: async (planId, data, _token) => {
    const idx = allPlans.findIndex((p) => p.id === planId);
    if (idx !== -1) {
      Object.assign(allPlans[idx], data);
      return { ...allPlans[idx] };
    }
    return { id: planId, ...data };
  },

  createPlan: async (data, _token) => {
    const newPlan = {
      id: Date.now(),
      ...data,
    };
    allPlans.push(newPlan);
    return { ...newPlan };
  },

  deletePlan: async (planId, _token) => {
    const idx = allPlans.findIndex((p) => p.id === planId);
    if (idx !== -1) {
      allPlans.splice(idx, 1);
    }
    return { success: true };
  },
};

export default contentService;
