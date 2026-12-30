import type { AccountCapability, AccountMode } from '../types/account'

export function defaultModeForCapability(
  capability: AccountCapability,
): AccountMode {
  return capability === 'provider' ? 'provider' : 'customer'
}

export function canUseMode(
  capability: AccountCapability,
  mode: AccountMode,
): boolean {
  if (capability === 'both') {
    return true
  }
  return capability === mode
}

export function dashboardPathForMode(mode: AccountMode): string {
  return mode === 'provider' ? '/provider' : '/customer'
}
