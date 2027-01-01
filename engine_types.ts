/**
 * Hansalrl2 Official Website Type Definitions (engine_types.ts)
 * Copyright (c) 2016-2027 Hans (@Hansalrl2) / CV Hansalrl Digital Cloud
 * License: All Rights Reserved (see LICENSE)
 */

export type StudioThemeId =
  | 'midnight'
  | 'sanctuary'
  | 'sakura'
  | 'velvet'
  | 'ocean'
  | 'cyber'
  | 'sunset'
  | 'daylight';

export interface HansLocationState {
  lat: number | null;
  lon: number | null;
  city: string;
  region: string;
  country: string;
  isp: string;
  source: 'WiFi / Jaringan' | 'Data Seluler (SIM/eSIM)' | 'GPS Satelit' | 'Mendeteksi...';
}

export interface NetworkDiagnosis {
  online: boolean;
  airplaneModeLikely: boolean;
  connectionKind: 'wifi' | 'cellular' | 'ethernet' | 'offline' | 'unknown';
  effectiveClass: '5G' | '4G+' | '4G' | '3G' | '2G' | 'OFFLINE';
  providerFriendlyName: string;
  ssidProtectedByBrowser: true;
}

export interface SiteManifestConfig {
  owner: string;
  organization: string;
  siteUrl: string;
  repositoryUrl: string;
  defaultTheme: StudioThemeId;
  availableThemes: StudioThemeId[];
}
