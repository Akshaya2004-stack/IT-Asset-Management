import { WebPartContext } from '@microsoft/sp-webpart-base';
import { SPPermission } from '@microsoft/sp-page-context';

export interface IUserPermissions {
  isSiteAdmin: boolean;
  canManageWeb: boolean;
  canManageLists: boolean;
  canAddItems: boolean;
  canEditItems: boolean;
  canDeleteItems: boolean;
  canApproveItems: boolean;
  canViewItems: boolean;
}

export class PermissionService {
  /**
   * Evaluates the current user's effective permissions on the current SharePoint Web site
   * using SharePoint's native SPPermission mask.
   */
  public static getUserPermissions(context: WebPartContext): IUserPermissions {
    try {
      // 1. Check if user is a Site Collection Administrator
      const legacyContext = (context.pageContext as any).legacyPageContext;
      const isSiteAdmin = legacyContext?.isSiteAdmin === true;

      // 2. Extract user's effective SPPermission mask from context
      const webPermissions = context.pageContext?.web?.permissions;
      let spPermission: SPPermission;

      if (webPermissions instanceof SPPermission) {
        spPermission = webPermissions;
      } else if (webPermissions && (webPermissions as any).value) {
        spPermission = new SPPermission((webPermissions as any).value);
      } else {
        // Fallback mask if context is not yet loaded
        spPermission = isSiteAdmin ? SPPermission.fullMask : SPPermission.viewListItems;
      }

      // 3. Evaluate standard SharePoint Foundation permissions
      const canManageWeb = isSiteAdmin || spPermission.hasPermission(SPPermission.manageWeb);
      const canManageLists = isSiteAdmin || spPermission.hasPermission(SPPermission.manageLists);
      const canAddItems = isSiteAdmin || spPermission.hasPermission(SPPermission.addListItems);
      const canEditItems = isSiteAdmin || spPermission.hasPermission(SPPermission.editListItems);
      const canDeleteItems = isSiteAdmin || spPermission.hasPermission(SPPermission.deleteListItems);
      const canApproveItems = isSiteAdmin || spPermission.hasPermission(SPPermission.approveItems);
      const canViewItems = spPermission.hasPermission(SPPermission.viewListItems);

      return {
        isSiteAdmin,
        canManageWeb,
        canManageLists,
        canAddItems,
        canEditItems,
        canDeleteItems,
        canApproveItems,
        canViewItems
      };
    } catch (err) {
      console.warn('Unable to evaluate SPPermission, falling back to contributor permissions:', err);
      return {
        isSiteAdmin: false,
        canManageWeb: false,
        canManageLists: false,
        canAddItems: true,
        canEditItems: true,
        canDeleteItems: false,
        canApproveItems: false,
        canViewItems: true
      };
    }
  }

  /**
   * Helper to check an individual permission on demand
   */
  public static hasPermission(context: WebPartContext, permission: SPPermission): boolean {
    try {
      const legacyContext = (context.pageContext as any).legacyPageContext;
      if (legacyContext?.isSiteAdmin) {
        return true;
      }

      const webPermissions = context.pageContext?.web?.permissions;
      if (webPermissions) {
        const spPerm = webPermissions instanceof SPPermission
          ? webPermissions
          : new SPPermission((webPermissions as any).value);
        return spPerm.hasPermission(permission);
      }
      return false;
    } catch {
      return false;
    }
  }
}

