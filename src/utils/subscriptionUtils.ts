/**
 * Subscription and Feature Access Utilities
 * Handles module access, limits, and feature availability based on tier
 */

import { SubscriptionTier, ModuleFeature } from '@types/index';
import { FEATURE_CONFIGS } from '@constants/integrations';

export interface ModuleAccess {
  canAccess: boolean;
  limitReached: boolean;
  current: number;
  limit: number | null;
  tier: SubscriptionTier;
}

/**
 * Check if a module is available for a given subscription tier
 */
export const isModuleAvailable = (module: ModuleFeature, tier: SubscriptionTier): boolean => {
  const config = FEATURE_CONFIGS[module];
  if (!config) return false;

  switch (tier) {
    case 'free':
      return config.freeAllowed;
    case 'starter':
      return config.starterAllowed;
    case 'professional':
      return config.professionalAllowed;
    case 'enterprise':
      return config.enterpriseAllowed;
    default:
      return false;
  }
};

/**
 * Get the limit for a module in a given tier
 */
export const getModuleLimit = (module: ModuleFeature, tier: SubscriptionTier): number | null => {
  const config = FEATURE_CONFIGS[module];
  if (!config || !config.limits) return null;

  const limits = config.limits as Record<SubscriptionTier, number | undefined>;
  return limits[tier] ?? null;
};

/**
 * Check module access with detailed response
 */
export const checkModuleAccess = (
  module: ModuleFeature,
  tier: SubscriptionTier,
  currentUsage: number = 0,
): ModuleAccess => {
  const canAccess = isModuleAvailable(module, tier);
  const limit = getModuleLimit(module, tier);
  const limitReached = limit !== null && limit !== -1 && currentUsage >= limit;

  return {
    canAccess,
    limitReached,
    current: currentUsage,
    limit,
    tier,
  };
};

/**
 * Get modules restricted by tier
 */
export const getRestrictedModules = (tier: SubscriptionTier): ModuleFeature[] => {
  const restrictedModules: ModuleFeature[] = [];

  Object.keys(FEATURE_CONFIGS).forEach((module) => {
    const config = FEATURE_CONFIGS[module as ModuleFeature];
    if (!isModuleAvailable(module as ModuleFeature, tier)) {
      restrictedModules.push(module as ModuleFeature);
    }
  });

  return restrictedModules;
};

/**
 * Get upgrade suggestion for accessing a module
 */
export const getUpgradeSuggestion = (module: ModuleFeature, currentTier: SubscriptionTier): SubscriptionTier | null => {
  const tiers: SubscriptionTier[] = ['free', 'starter', 'professional', 'enterprise'];
  const tierIndex = tiers.indexOf(currentTier);

  for (let i = tierIndex + 1; i < tiers.length; i++) {
    if (isModuleAvailable(module, tiers[i])) {
      return tiers[i];
    }
  }

  return null;
};

/**
 * Get a summary of all available modules for a tier
 */
export const getTierModules = (tier: SubscriptionTier): Record<ModuleFeature, boolean> => {
  const modules: Record<ModuleFeature, boolean> = {} as Record<ModuleFeature, boolean>;

  Object.keys(FEATURE_CONFIGS).forEach((module) => {
    modules[module as ModuleFeature] = isModuleAvailable(module as ModuleFeature, tier);
  });

  return modules;
};

/**
 * Format upgrade message
 */
export const formatUpgradeMessage = (module: ModuleFeature, currentTier: SubscriptionTier): string => {
  const suggestedTier = getUpgradeSuggestion(module, currentTier);

  if (!suggestedTier) {
    return `${module} is not available at any tier. Please contact support.`;
  }

  const tierLabels: Record<SubscriptionTier, string> = {
    free: 'Free',
    starter: 'Starter',
    professional: 'Professional',
    enterprise: 'Enterprise',
  };

  return `Upgrade to ${tierLabels[suggestedTier]} plan to access ${module}.`;
};

/**
 * Get feature comparison for marketing page
 */
export const getFeatureComparison = (module: ModuleFeature) => {
  const config = FEATURE_CONFIGS[module];
  return {
    module,
    free: config.freeAllowed,
    starter: config.starterAllowed,
    professional: config.professionalAllowed,
    enterprise: config.enterpriseAllowed,
    limits: config.limits,
  };
};
