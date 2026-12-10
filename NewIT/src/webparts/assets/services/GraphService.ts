import { WebPartContext } from '@microsoft/sp-webpart-base';
import { IOrgChartNode, ICurrentUserProfile } from '../models/IIntranetModels';

export class GraphService {
  private _context: WebPartContext;

  constructor(context: WebPartContext) {
    this._context = context;
  }

  public async getUserProfile(): Promise<ICurrentUserProfile> {
    try {
      const client = await this._context.msGraphClientFactory.getClient('3');
      const user = await client.api('/me').select('displayName,mail,userPrincipalName,jobTitle').get();

      let photoUrl = '';
      try {
        const photoBlob = await client.api('/me/photo/$value').get();
        if (photoBlob) {
          photoUrl = URL.createObjectURL(photoBlob);
        }
      } catch {
        photoUrl = `${this._context.pageContext.web.absoluteUrl}/_layouts/15/userphoto.aspx?size=L&accountname=${encodeURIComponent(user.mail || user.userPrincipalName)}`;
      }

      return {
        displayName: user.displayName || this._context.pageContext.user.displayName,
        email: user.mail || user.userPrincipalName || this._context.pageContext.user.email,
        jobTitle: user.jobTitle || 'Team Member',
        photoUrl
      };
    } catch {
      return {
        displayName: this._context.pageContext.user.displayName || 'Team Member',
        email: this._context.pageContext.user.email || '',
        photoUrl: `${this._context.pageContext.web.absoluteUrl}/_layouts/15/userphoto.aspx?size=L&accountname=${encodeURIComponent(this._context.pageContext.user.email)}`
      };
    }
  }

  public async getOrgChart(): Promise<IOrgChartNode> {
    try {
      const client = await this._context.msGraphClientFactory.getClient('3');
      // Attempt to query manager or leadership team
      const me = await client.api('/me').select('id,displayName,jobTitle,mail').get();
      let manager: any = null;
      try {
        manager = await client.api('/me/manager').select('id,displayName,jobTitle,mail').get();
      } catch {
        manager = null;
      }

      const rootNode: IOrgChartNode = {
        id: manager ? manager.id : me.id,
        name: manager ? manager.displayName : me.displayName,
        role: manager ? (manager.jobTitle || 'Executive') : (me.jobTitle || 'Department Lead'),
        reports: []
      };

      try {
        const targetId = manager ? manager.id : me.id;
        const reportsRes = await client.api(`/users/${targetId}/directReports`).select('id,displayName,jobTitle,mail').get();
        if (reportsRes && reportsRes.value && reportsRes.value.length > 0) {
          rootNode.reports = reportsRes.value.slice(0, 4).map((r: any) => ({
            id: r.id,
            name: r.displayName,
            role: r.jobTitle || 'Specialist'
          }));
        }
      } catch {
        // Direct reports not permitted or empty
      }

      if (rootNode.reports && rootNode.reports.length > 0) {
        return rootNode;
      }
    } catch {
      // Graph access not configured or denied, use default reference structure
    }

    // Default reference org structure matching the design mockup
    return {
      id: 'exec-1',
      name: 'Priya Sharma',
      role: 'CEO',
      photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
      reports: [
        {
          id: 'exec-2',
          name: 'David Kim',
          role: 'CTO',
          photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80'
        },
        {
          id: 'exec-3',
          name: 'Maria Lopez',
          role: 'COO',
          photoUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80'
        },
        {
          id: 'exec-4',
          name: 'James Wilson',
          role: 'CFO',
          photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80'
        }
      ]
    };
  }
}

