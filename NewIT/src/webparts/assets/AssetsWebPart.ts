import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  type IPropertyPaneConfiguration,
  PropertyPaneTextField,
  PropertyPaneToggle,
  PropertyPaneDropdown
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';
import { IReadonlyTheme } from '@microsoft/sp-component-base';
import { initializeIcons } from '@fluentui/react/lib/Icons';

import Assets from './components/Assets';
import { IAssetsProps } from './components/IAssetsProps';

export interface IAssetsWebPartProps {
  siteTitle: string;
  customGreeting: string;
  customSubtitle: string;
  bannerImage: string;
  weatherLocation: string;
  strictSharePointOnly: boolean;
  showPreviewWhenEmpty: boolean;
  countdownTitle: string;
  countdownDate: string;
  helpdeskUrl: string;
  newsSourceSiteUrl: string;
  newsSourceType: 'auto' | 'sitePages' | 'customList';
  showLeftSidebar: boolean;
  showGlobalHeader: boolean;
  showAdminDiagnostics: boolean;
}

export default class AssetsWebPart extends BaseClientSideWebPart<IAssetsWebPartProps> {

  public onInit(): Promise<void> {
    initializeIcons();
    return super.onInit();
  }

  public render(): void {
    const element: React.ReactElement<IAssetsProps> = React.createElement(
      Assets,
      {
        context: this.context,
        siteTitle: this.properties.siteTitle || 'Contoso',
        customGreeting: this.properties.customGreeting,
        customSubtitle: this.properties.customSubtitle || 'Together we innovate, grow and succeed.',
        bannerImage: this.properties.bannerImage,
        weatherLocation: this.properties.weatherLocation || 'New York, USA',
        strictSharePointOnly: !!this.properties.strictSharePointOnly,
        showPreviewWhenEmpty: this.properties.showPreviewWhenEmpty !== false,
        countdownTitle: this.properties.countdownTitle || 'Annual Company Summit',
        countdownDate: this.properties.countdownDate,
        helpdeskUrl: this.properties.helpdeskUrl || '#',
        newsSourceSiteUrl: this.properties.newsSourceSiteUrl,
        newsSourceType: this.properties.newsSourceType || 'auto',
        showLeftSidebar: this.properties.showLeftSidebar !== false,
        showGlobalHeader: this.properties.showGlobalHeader !== false,
        showAdminDiagnostics: !!this.properties.showAdminDiagnostics
      }
    );

    ReactDom.render(element, this.domElement);
  }

  protected onThemeChanged(currentTheme: IReadonlyTheme | undefined): void {
    if (!currentTheme) {
      return;
    }

    const { semanticColors } = currentTheme;
    if (semanticColors) {
      this.domElement.style.setProperty('--bodyText', semanticColors.bodyText || null);
      this.domElement.style.setProperty('--link', semanticColors.link || null);
      this.domElement.style.setProperty('--linkHovered', semanticColors.linkHovered || null);
    }
  }

  protected onDispose(): void {
    ReactDom.unmountComponentAtNode(this.domElement);
  }

  protected get dataVersion(): Version {
    return Version.parse('1.0');
  }

  protected getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
    return {
      pages: [
        {
          header: {
            description: 'Configure your Corporate Intranet Homepage Web Part'
          },
          groups: [
            {
              groupName: 'Layout & Navigation Options',
              groupFields: [
                PropertyPaneToggle('showGlobalHeader', {
                  label: 'Show Global Intranet Header Bar',
                  checked: this.properties.showGlobalHeader !== false
                }),
                PropertyPaneToggle('showLeftSidebar', {
                  label: 'Show Left Navigation Rail',
                  checked: this.properties.showLeftSidebar !== false
                }),
                PropertyPaneToggle('showAdminDiagnostics', {
                  label: 'Show Diagnostic Connectivity Pill (Admin)',
                  checked: !!this.properties.showAdminDiagnostics
                })
              ]
            },
            {
              groupName: 'Branding & Hero Banner',
              groupFields: [
                PropertyPaneTextField('siteTitle', {
                  label: 'Organization / Intranet Name',
                  value: this.properties.siteTitle || 'Contoso'
                }),
                PropertyPaneTextField('customGreeting', {
                  label: 'Custom Greeting (Leave blank for personalized name)',
                  value: this.properties.customGreeting
                }),
                PropertyPaneTextField('customSubtitle', {
                  label: 'Hero Subtitle Slogan',
                  value: this.properties.customSubtitle || 'Together we innovate, grow and succeed.'
                }),
                PropertyPaneTextField('bannerImage', {
                  label: 'Hero Banner Image URL',
                  value: this.properties.bannerImage
                }),
                PropertyPaneTextField('weatherLocation', {
                  label: 'Weather Location Display',
                  value: this.properties.weatherLocation || 'New York, USA'
                })
              ]
            },
            {
              groupName: 'News Source & Cross-Site Connectivity',
              groupFields: [
                PropertyPaneTextField('newsSourceSiteUrl', {
                  label: 'Source SharePoint Site URL (Optional)',
                  description: 'Leave empty to automatically use the current site. Or enter any specific SharePoint site URL (e.g., https://.../sites/CorporateHub) to pull cross-site news.',
                  value: this.properties.newsSourceSiteUrl
                }),
                PropertyPaneDropdown('newsSourceType', {
                  label: 'News Source Type',
                  options: [
                    { key: 'auto', text: 'Auto-Detect (Modern Site News + Custom List)' },
                    { key: 'sitePages', text: 'SharePoint Modern Site Pages News Only' },
                    { key: 'customList', text: 'Custom Intranet_News List Only' }
                  ],
                  selectedKey: this.properties.newsSourceType || 'auto'
                })
              ]
            },
            {
              groupName: 'SharePoint Lists & Connectivity',
              groupFields: [
                PropertyPaneToggle('strictSharePointOnly', {
                  label: 'Strict SharePoint List Connectivity',
                  checked: this.properties.strictSharePointOnly
                }),
                PropertyPaneToggle('showPreviewWhenEmpty', {
                  label: 'Show Realistic Preview when Lists are Empty',
                  checked: this.properties.showPreviewWhenEmpty !== false
                }),
                PropertyPaneTextField('helpdeskUrl', {
                  label: 'Helpdesk Portal URL',
                  value: this.properties.helpdeskUrl
                })
              ]
            },
            {
              groupName: 'Countdown Event Settings',
              groupFields: [
                PropertyPaneTextField('countdownTitle', {
                  label: 'Summit / Event Name',
                  value: this.properties.countdownTitle || 'Annual Company Summit'
                }),
                PropertyPaneTextField('countdownDate', {
                  label: 'Target Event Date (YYYY-MM-DDTHH:MM:SS)',
                  value: this.properties.countdownDate
                })
              ]
            }
          ]
        }
      ]
    };
  }
}
