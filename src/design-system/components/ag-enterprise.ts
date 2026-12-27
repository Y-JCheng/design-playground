"use client";

/**
 * AG Grid + AG Charts Enterprise: import this file (for its side effect) in any panel or page that
 * uses enterprise features (row grouping, pivot, side bar, Excel export, range selection, integrated
 * charts, master/detail, enterprise chart series). It registers every enterprise module once and sets
 * the licence.
 *
 * The licence key is read from NEXT_PUBLIC_AG_LICENSE_KEY (put it in .env.local). Without it
 * everything still works, with a watermark and a console warning. NEXT_PUBLIC_ means the key is
 * visible in the browser bundle, which AG Grid's licence allows (it only checks the key's domain/expiry).
 */
import { AgChartsEnterpriseModule, AllEnterpriseModule as ChartsEnterpriseModule, LicenseManager as ChartsLicense } from "ag-charts-enterprise";
import { ModuleRegistry } from "ag-charts-community";
import { AllEnterpriseModule, LicenseManager } from "ag-grid-enterprise";
import { ModuleRegistry as GridModuleRegistry } from "ag-grid-community";

const key = process.env.NEXT_PUBLIC_AG_LICENSE_KEY;
if (key) {
  LicenseManager.setLicenseKey(key);
  ChartsLicense.setLicenseKey(key);
}

ModuleRegistry.registerModules([ChartsEnterpriseModule]);
// integrated charts: the grid's "Chart Range" draws with AG Charts Enterprise
GridModuleRegistry.registerModules([AllEnterpriseModule.with(AgChartsEnterpriseModule)]);

export const AG_ENTERPRISE_READY = true;
