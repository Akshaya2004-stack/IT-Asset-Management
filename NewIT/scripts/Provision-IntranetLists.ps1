<#
.SYNOPSIS
    Automated SharePoint Online List Provisioning Script for the Corporate Intranet Homepage SPFx Web Part.

.DESCRIPTION
    This script provisions all 9 required SharePoint Lists with their fields, content types,
    and initial sample items to match the reference design in media_1794218749500_e1ae66bd.jpg.
    Lists created:
    1. Intranet_News
    2. Intranet_QuickLinks
    3. Intranet_Events
    4. Intranet_FAQs
    5. Intranet_Announcements
    6. Intranet_Tasks
    7. Intranet_Polls
    8. Intranet_Countdowns
    9. Intranet_KPIs

.EXAMPLE
    .\Provision-IntranetLists.ps1 -SiteUrl "https://contoso.sharepoint.com/sites/Intranet"
#>

[CmdletBinding()]
param (
    [Parameter(Mandatory = $true, HelpMessage = "The URL of your SharePoint Online Site Collection")]
    [string]$SiteUrl
)

# Check for PnP.PowerShell
if (-not (Get-Module -ListAvailable -Name "PnP.PowerShell")) {
    Write-Host "[!] PnP.PowerShell is required. Installing PnP.PowerShell for the current user..." -ForegroundColor Yellow
    Install-Module -Name "PnP.PowerShell" -Scope CurrentUser -AllowClobber -Force
}

Write-Host "`n========================================================" -ForegroundColor Cyan
Write-Host "   Connecting to SharePoint Online Site: $SiteUrl" -ForegroundColor Cyan
Write-Host "========================================================`n" -ForegroundColor Cyan

Connect-PnPOnline -Url $SiteUrl -Interactive

function Ensure-List {
    param (
        [string]$Title,
        [int]$Template = 100,
        [string]$Description = ""
    )
    $list = Get-PnPList -Identity $Title -ErrorAction SilentlyContinue
    if (-not $list) {
        Write-Host "Creating list '$Title'..." -ForegroundColor Green
        $list = New-PnPList -Title $Title -Template (Get-PnPProperty -ClientObject (New-Object Microsoft.SharePoint.Client.ListTemplate) -Property InternalName -ErrorAction SilentlyContinue) -ErrorAction SilentlyContinue
        if (-not $list) {
            $list = New-PnPList -Title $Title -Template Custom -ErrorAction SilentlyContinue
        }
    } else {
        Write-Host "List '$Title' already exists." -ForegroundColor Gray
    }
    return $list
}

function Ensure-Field {
    param (
        [string]$ListTitle,
        [string]$DisplayName,
        [string]$InternalName,
        [string]$Type = "Text"
    )
    $field = Get-PnPField -List $ListTitle -Identity $InternalName -ErrorAction SilentlyContinue
    if (-not $field) {
        Write-Host "  Adding field '$DisplayName' ($InternalName) to '$ListTitle'..." -ForegroundColor Yellow
        Add-PnPField -List $ListTitle -DisplayName $DisplayName -InternalName $InternalName -Type $Type -AddToDefaultView | Out-Null
    }
}

# ----------------------------------------------------
# 1. Intranet_News
# ----------------------------------------------------
Write-Host "`n[1/9] Provisioning Intranet_News..." -ForegroundColor White
Ensure-List -Title "Intranet_News" -Description "Corporate news articles and updates"
Ensure-Field -ListTitle "Intranet_News" -DisplayName "Category" -InternalName "Category" -Type "Text"
Ensure-Field -ListTitle "Intranet_News" -DisplayName "Summary" -InternalName "Summary" -Type "Note"
Ensure-Field -ListTitle "Intranet_News" -DisplayName "ArticleUrl" -InternalName "ArticleUrl" -Type "URL"
Ensure-Field -ListTitle "Intranet_News" -DisplayName "ImageUrl" -InternalName "ImageUrl" -Type "URL"
Ensure-Field -ListTitle "Intranet_News" -DisplayName "PublishDate" -InternalName "PublishDate" -Type "DateTime"
Ensure-Field -ListTitle "Intranet_News" -DisplayName "LikesCount" -InternalName "LikesCount" -Type "Number"
Ensure-Field -ListTitle "Intranet_News" -DisplayName "CommentsCount" -InternalName "CommentsCount" -Type "Number"
Ensure-Field -ListTitle "Intranet_News" -DisplayName "IsFeatured" -InternalName "IsFeatured" -Type "Boolean"

# Seed News
$existingNews = Get-PnPListItem -List "Intranet_News" -PageSize 1
if ($existingNews.Count -eq 0) {
    Write-Host "  Seeding sample news items..." -ForegroundColor Cyan
    Add-PnPListItem -List "Intranet_News" -Values @{
        "Title" = "Contoso Wins Innovation Excellence Award 2025";
        "Category" = "Company News";
        "Summary" = "Recognized for pioneering digital workplace solutions across global offices.";
        "ArticleUrl" = "https://contoso.sharepoint.com, Read Story";
        "ImageUrl" = "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&auto=format&fit=crop&q=80, Featured Image";
        "PublishDate" = (Get-Date).AddDays(-3);
        "LikesCount" = 125;
        "CommentsCount" = 24;
        "IsFeatured" = $true
    } | Out-Null

    Add-PnPListItem -List "Intranet_News" -Values @{
        "Title" = "New Hybrid Work Policy Effective May 1, 2025";
        "Category" = "Policy";
        "ArticleUrl" = "https://contoso.sharepoint.com, Read Policy";
        "ImageUrl" = "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&auto=format&fit=crop&q=80, Thumbnail";
        "PublishDate" = (Get-Date).AddDays(-4);
        "LikesCount" = 88;
        "CommentsCount" = 15;
        "IsFeatured" = $false
    } | Out-Null

    Add-PnPListItem -List "Intranet_News" -Values @{
        "Title" = "Earth Day 2025: Together for a Greener Tomorrow";
        "Category" = "Sustainability";
        "ArticleUrl" = "https://contoso.sharepoint.com, Read More";
        "ImageUrl" = "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=400&auto=format&fit=crop&q=80, Thumbnail";
        "PublishDate" = (Get-Date).AddDays(-6);
        "LikesCount" = 64;
        "CommentsCount" = 9;
        "IsFeatured" = $false
    } | Out-Null
}

# ----------------------------------------------------
# 2. Intranet_QuickLinks
# ----------------------------------------------------
Write-Host "`n[2/9] Provisioning Intranet_QuickLinks..." -ForegroundColor White
Ensure-List -Title "Intranet_QuickLinks" -Description "Quick access shortcuts"
Ensure-Field -ListTitle "Intranet_QuickLinks" -DisplayName "Url" -InternalName "Url" -Type "URL"
Ensure-Field -ListTitle "Intranet_QuickLinks" -DisplayName "IconName" -InternalName "IconName" -Type "Text"
Ensure-Field -ListTitle "Intranet_QuickLinks" -DisplayName "Target" -InternalName "Target" -Type "Text"
Ensure-Field -ListTitle "Intranet_QuickLinks" -DisplayName "Order" -InternalName "Order0" -Type "Number"

$existingLinks = Get-PnPListItem -List "Intranet_QuickLinks" -PageSize 1
if ($existingLinks.Count -eq 0) {
    Write-Host "  Seeding sample Quick Links..." -ForegroundColor Cyan
    $links = @(
        @{ Title = "HR Portal"; Url = "https://contoso.sharepoint.com/sites/hr"; Icon = "People"; Order = 1 },
        @{ Title = "IT Support"; Url = "https://contoso.sharepoint.com/sites/it"; Icon = "Headset"; Order = 2 },
        @{ Title = "Expense Claims"; Url = "https://contoso.sharepoint.com/sites/finance"; Icon = "PaymentCard"; Order = 3 },
        @{ Title = "Travel Booking"; Url = "https://contoso.sharepoint.com/sites/travel"; Icon = "Airplane"; Order = 4 },
        @{ Title = "Learning Hub"; Url = "https://contoso.sharepoint.com/sites/learning"; Icon = "Education"; Order = 5 },
        @{ Title = "Forms"; Url = "https://forms.office.com"; Icon = "Survey"; Order = 6 },
        @{ Title = "Benefits"; Url = "https://contoso.sharepoint.com/sites/benefits"; Icon = "Shield"; Order = 7 },
        @{ Title = "Policies"; Url = "https://contoso.sharepoint.com/sites/policies"; Icon = "FileText"; Order = 8 }
    )
    foreach ($l in $links) {
        Add-PnPListItem -List "Intranet_QuickLinks" -Values @{
            "Title" = $l.Title;
            "Url" = "$($l.Url), $($l.Title)";
            "IconName" = $l.Icon;
            "Target" = "_blank";
            "Order0" = $l.Order
        } | Out-Null
    }
}

# ----------------------------------------------------
# 3. Intranet_Events
# ----------------------------------------------------
Write-Host "`n[3/9] Provisioning Intranet_Events..." -ForegroundColor White
Ensure-List -Title "Intranet_Events" -Description "Corporate calendar events"
Ensure-Field -ListTitle "Intranet_Events" -DisplayName "EventDate" -InternalName "EventDate" -Type "DateTime"
Ensure-Field -ListTitle "Intranet_Events" -DisplayName "EndDate" -InternalName "EndDate" -Type "DateTime"
Ensure-Field -ListTitle "Intranet_Events" -DisplayName "Location" -InternalName "Location" -Type "Text"
Ensure-Field -ListTitle "Intranet_Events" -DisplayName "Category" -InternalName "Category" -Type "Text"
Ensure-Field -ListTitle "Intranet_Events" -DisplayName "ImageUrl" -InternalName "ImageUrl" -Type "URL"
Ensure-Field -ListTitle "Intranet_Events" -DisplayName "EventUrl" -InternalName "EventUrl" -Type "URL"

$existingEvents = Get-PnPListItem -List "Intranet_Events" -PageSize 1
if ($existingEvents.Count -eq 0) {
    Write-Host "  Seeding sample Events..." -ForegroundColor Cyan
    Add-PnPListItem -List "Intranet_Events" -Values @{
        "Title" = "Town Hall Meeting";
        "EventDate" = (Get-Date).AddDays(2).Date.AddHours(10);
        "EndDate" = (Get-Date).AddDays(2).Date.AddHours(11);
        "Location" = "Auditorium";
        "Category" = "Meeting";
        "ImageUrl" = "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=200&auto=format&fit=crop&q=80, Town Hall";
        "EventUrl" = "https://teams.microsoft.com, Join Online"
    } | Out-Null

    Add-PnPListItem -List "Intranet_Events" -Values @{
        "Title" = "Project Kickoff";
        "EventDate" = (Get-Date).AddDays(4).Date.AddHours(14);
        "EndDate" = (Get-Date).AddDays(4).Date.AddHours(15);
        "Location" = "Conference Room B";
        "Category" = "Project";
        "ImageUrl" = "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=200&auto=format&fit=crop&q=80, Kickoff";
        "EventUrl" = "https://teams.microsoft.com, Join"
    } | Out-Null

    Add-PnPListItem -List "Intranet_Events" -Values @{
        "Title" = "Wellness Webinar";
        "EventDate" = (Get-Date).AddDays(6).Date.AddHours(11);
        "EndDate" = (Get-Date).AddDays(6).Date.AddHours(12);
        "Location" = "Online";
        "Category" = "Health";
        "ImageUrl" = "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=200&auto=format&fit=crop&q=80, Wellness";
        "EventUrl" = "https://teams.microsoft.com, Join Webinar"
    } | Out-Null
}

# ----------------------------------------------------
# 4. Intranet_FAQs
# ----------------------------------------------------
Write-Host "`n[4/9] Provisioning Intranet_FAQs..." -ForegroundColor White
Ensure-List -Title "Intranet_FAQs" -Description "Employee FAQs and Knowledgebase"
Ensure-Field -ListTitle "Intranet_FAQs" -DisplayName "Answer" -InternalName "Answer" -Type "Note"
Ensure-Field -ListTitle "Intranet_FAQs" -DisplayName "Category" -InternalName "Category" -Type "Text"
Ensure-Field -ListTitle "Intranet_FAQs" -DisplayName "Order" -InternalName "Order0" -Type "Number"

$existingFaqs = Get-PnPListItem -List "Intranet_FAQs" -PageSize 1
if ($existingFaqs.Count -eq 0) {
    Write-Host "  Seeding sample FAQs..." -ForegroundColor Cyan
    $faqs = @(
        @{ Q = "How do I reset my password?"; A = "Navigate to https://passwordreset.microsoftonline.com or contact IT Support at helpdesk@company.com."; Cat = "IT Support"; Ord = 1 },
        @{ Q = "Where can I find company policies?"; A = "Company policies are located under the Documents section in the 'Policies & Procedures' library."; Cat = "Policies"; Ord = 2 },
        @{ Q = "How to request time off?"; A = "Submit your PTO request via the HR Portal > Leave Request workflow before the start of each pay period."; Cat = "HR"; Ord = 3 },
        @{ Q = "Who do I contact for IT support?"; A = "You can submit a ticket in the Helpdesk Portal or call extension 4357 (HELP) for urgent issues."; Cat = "IT Support"; Ord = 4 }
    )
    foreach ($f in $faqs) {
        Add-PnPListItem -List "Intranet_FAQs" -Values @{
            "Title" = $f.Q;
            "Answer" = $f.A;
            "Category" = $f.Cat;
            "Order0" = $f.Ord
        } | Out-Null
    }
}

# ----------------------------------------------------
# 5. Intranet_Announcements
# ----------------------------------------------------
Write-Host "`n[5/9] Provisioning Intranet_Announcements..." -ForegroundColor White
Ensure-List -Title "Intranet_Announcements" -Description "Important company notices"
Ensure-Field -ListTitle "Intranet_Announcements" -DisplayName "Department" -InternalName "Department" -Type "Text"
Ensure-Field -ListTitle "Intranet_Announcements" -DisplayName "Details" -InternalName "Details" -Type "Note"
Ensure-Field -ListTitle "Intranet_Announcements" -DisplayName "IconType" -InternalName "IconType" -Type "Text"
Ensure-Field -ListTitle "Intranet_Announcements" -DisplayName "AnnouncementDate" -InternalName "AnnouncementDate" -Type "DateTime"

$existingAnn = Get-PnPListItem -List "Intranet_Announcements" -PageSize 1
if ($existingAnn.Count -eq 0) {
    Write-Host "  Seeding sample Announcements..." -ForegroundColor Cyan
    Add-PnPListItem -List "Intranet_Announcements" -Values @{
        "Title" = "System Maintenance";
        "Department" = "IT Department";
        "Details" = "This weekend (Apr 26-27)";
        "IconType" = "Megaphone";
        "AnnouncementDate" = (Get-Date).AddDays(-2)
    } | Out-Null

    Add-PnPListItem -List "Intranet_Announcements" -Values @{
        "Title" = "New Benefits Program";
        "Department" = "HR Department";
        "Details" = "Open enrollment now available";
        "IconType" = "Gift";
        "AnnouncementDate" = (Get-Date).AddDays(-3)
    } | Out-Null
}

# ----------------------------------------------------
# 6. Intranet_Tasks
# ----------------------------------------------------
Write-Host "`n[6/9] Provisioning Intranet_Tasks..." -ForegroundColor White
Ensure-List -Title "Intranet_Tasks" -Description "Corporate and employee to-do tasks"
Ensure-Field -ListTitle "Intranet_Tasks" -DisplayName "DueDate" -InternalName "DueDate" -Type "DateTime"
Ensure-Field -ListTitle "Intranet_Tasks" -DisplayName "IsCompleted" -InternalName "IsCompleted" -Type "Boolean"
Ensure-Field -ListTitle "Intranet_Tasks" -DisplayName "Priority" -InternalName "Priority" -Type "Text"

$existingTasks = Get-PnPListItem -List "Intranet_Tasks" -PageSize 1
if ($existingTasks.Count -eq 0) {
    Write-Host "  Seeding sample Tasks..." -ForegroundColor Cyan
    Add-PnPListItem -List "Intranet_Tasks" -Values @{
        "Title" = "Complete Q2 Report";
        "DueDate" = (Get-Date);
        "IsCompleted" = $false;
        "Priority" = "High"
    } | Out-Null

    Add-PnPListItem -List "Intranet_Tasks" -Values @{
        "Title" = "Review Budget Proposal";
        "DueDate" = (Get-Date).AddDays(1);
        "IsCompleted" = $false;
        "Priority" = "Normal"
    } | Out-Null

    Add-PnPListItem -List "Intranet_Tasks" -Values @{
        "Title" = "Update Project Plan";
        "DueDate" = (Get-Date).AddDays(4);
        "IsCompleted" = $false;
        "Priority" = "Normal"
    } | Out-Null
}

# ----------------------------------------------------
# 7. Intranet_Polls
# ----------------------------------------------------
Write-Host "`n[7/9] Provisioning Intranet_Polls..." -ForegroundColor White
Ensure-List -Title "Intranet_Polls" -Description "Interactive employee pulse surveys"
Ensure-Field -ListTitle "Intranet_Polls" -DisplayName "Question" -InternalName "Question" -Type "Text"
Ensure-Field -ListTitle "Intranet_Polls" -DisplayName "Options" -InternalName "Options" -Type "Note"
Ensure-Field -ListTitle "Intranet_Polls" -DisplayName "IsActive" -InternalName "IsActive" -Type "Boolean"

$existingPolls = Get-PnPListItem -List "Intranet_Polls" -PageSize 1
if ($existingPolls.Count -eq 0) {
    Write-Host "  Seeding sample Quick Poll..." -ForegroundColor Cyan
    $pollOptionsJson = '[{"id":"opt-1","text":"On-site","votes":142},{"id":"opt-2","text":"Hybrid","votes":489},{"id":"opt-3","text":"Remote","votes":275}]'
    Add-PnPListItem -List "Intranet_Polls" -Values @{
        "Title" = "Workplace Preference";
        "Question" = "What's your preferred work model?";
        "Options" = $pollOptionsJson;
        "IsActive" = $true
    } | Out-Null
}

# ----------------------------------------------------
# 8. Intranet_Countdowns
# ----------------------------------------------------
Write-Host "`n[8/9] Provisioning Intranet_Countdowns..." -ForegroundColor White
Ensure-List -Title "Intranet_Countdowns" -Description "Company milestones and countdown events"
Ensure-Field -ListTitle "Intranet_Countdowns" -DisplayName "TargetDate" -InternalName "TargetDate" -Type "DateTime"
Ensure-Field -ListTitle "Intranet_Countdowns" -DisplayName "ActionText" -InternalName "ActionText" -Type "Text"
Ensure-Field -ListTitle "Intranet_Countdowns" -DisplayName "ActionUrl" -InternalName "ActionUrl" -Type "URL"
Ensure-Field -ListTitle "Intranet_Countdowns" -DisplayName "BackgroundImageUrl" -InternalName "BackgroundImageUrl" -Type "URL"

$existingCountdowns = Get-PnPListItem -List "Intranet_Countdowns" -PageSize 1
if ($existingCountdowns.Count -eq 0) {
    Write-Host "  Seeding Countdown Event..." -ForegroundColor Cyan
    Add-PnPListItem -List "Intranet_Countdowns" -Values @{
        "Title" = "Annual Company Summit";
        "TargetDate" = (Get-Date).AddDays(23).AddHours(13).AddMinutes(35);
        "ActionText" = "Save the Date";
        "ActionUrl" = "https://contoso.sharepoint.com, Event Details"
    } | Out-Null
}

# ----------------------------------------------------
# 9. Intranet_KPIs
# ----------------------------------------------------
Write-Host "`n[9/9] Provisioning Intranet_KPIs..." -ForegroundColor White
Ensure-List -Title "Intranet_KPIs" -Description "Company impact numbers and metrics"
Ensure-Field -ListTitle "Intranet_KPIs" -DisplayName "MetricValue" -InternalName "MetricValue" -Type "Text"
Ensure-Field -ListTitle "Intranet_KPIs" -DisplayName "IconName" -InternalName "IconName" -Type "Text"
Ensure-Field -ListTitle "Intranet_KPIs" -DisplayName "Order" -InternalName "Order0" -Type "Number"

$existingKPIs = Get-PnPListItem -List "Intranet_KPIs" -PageSize 1
if ($existingKPIs.Count -eq 0) {
    Write-Host "  Seeding Impact KPIs..." -ForegroundColor Cyan
    Add-PnPListItem -List "Intranet_KPIs" -Values @{ "Title" = "Employees"; "MetricValue" = "2,500+"; "IconName" = "People"; "Order0" = 1 } | Out-Null
    Add-PnPListItem -List "Intranet_KPIs" -Values @{ "Title" = "Global Offices"; "MetricValue" = "25"; "IconName" = "Globe"; "Order0" = 2 } | Out-Null
    Add-PnPListItem -List "Intranet_KPIs" -Values @{ "Title" = "Best Workspace"; "MetricValue" = "#1"; "IconName" = "Trophy"; "Order0" = 3 } | Out-Null
}

Write-Host "`n========================================================" -ForegroundColor Green
Write-Host "   SUCCESS: All 9 SharePoint Lists and Data Provisioned!" -ForegroundColor Green
Write-Host "========================================================`n" -ForegroundColor Green

