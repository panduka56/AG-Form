<?php if (!defined('ABSPATH')) exit; ?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="robots" content="noindex, nofollow, noarchive">
    <title>Adams Gas — Stockist Admin</title>
    <link rel="icon" type="image/svg+xml" href="<?php echo esc_url(AGSF_PLUGIN_URL . 'assets/img/adamsgas-logo.svg'); ?>">
    <link rel="shortcut icon" href="<?php echo esc_url(AGSF_PLUGIN_URL . 'assets/img/adamsgas-logo.svg'); ?>">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="<?php echo esc_url(AGSF_PLUGIN_URL . 'assets/css/admin.css'); ?>">
</head>
<body>

    <!-- Auth Gate -->
    <div class="auth-gate" id="authGate">
        <div class="auth-card">
            <div class="auth-card__icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FB5A12" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0110 0v4"/>
                </svg>
            </div>
            <h2>Admin Access</h2>
            <p>Enter the admin password to continue</p>
            <form id="authForm" autocomplete="off">
                <input type="password" class="auth-card__input" id="authPassword" placeholder="Password" autofocus>
                <button type="submit" class="auth-card__btn">Unlock</button>
                <div class="auth-card__error" id="authError">Incorrect password. Please try again.</div>
            </form>
        </div>
    </div>

    <div id="adminContent" class="admin-content--locked">
    <!-- Navbar -->
    <nav class="navbar">
        <a href="/ag-register/" class="navbar__brand">
            <img class="navbar__logo" src="<?php echo esc_url(AGSF_PLUGIN_URL . 'assets/img/adamsgas-logo.svg'); ?>" alt="Adams Gas">
        </a>
        <span class="navbar__tag">Admin Panel</span>
    </nav>

    <div class="main">
        <!-- Header -->
        <div class="admin-header">
            <div class="admin-header__left">
                <h1>Stockist Submissions</h1>
                <p>Manage and export registered stockist data</p>
            </div>
            <div class="admin-actions">
                <a href="/ag-register/" class="btn btn--back">
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M10 3L5 8l5 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                    Back to Form
                </a>
                <button class="btn btn--danger" id="btnClearAll">
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M2 4h12M5.33 4V2.67a1.33 1.33 0 011.34-1.34h2.66a1.33 1.33 0 011.34 1.34V4m2 0v9.33a1.33 1.33 0 01-1.34 1.34H4.67a1.33 1.33 0 01-1.34-1.34V4h9.34z" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>
                    Clear All
                </button>
                <button class="btn btn--primary" id="btnExport">
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M14 10v2.67A1.33 1.33 0 0112.67 14H3.33A1.33 1.33 0 012 12.67V10M4.67 6.67L8 10l3.33-3.33M8 10V2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                    Export CSV
                </button>
            </div>
        </div>

        <!-- Stats -->
        <div class="stats-row">
            <div class="stat-card">
                <div class="stat-card__value" id="statTotal">0</div>
                <div class="stat-card__label">Total Stockists</div>
            </div>
            <div class="stat-card">
                <div class="stat-card__value" id="statToday">0</div>
                <div class="stat-card__label">Added Today</div>
            </div>
            <div class="stat-card">
                <div class="stat-card__value" id="statWeek">0</div>
                <div class="stat-card__label">This Week</div>
            </div>
        </div>

        <!-- Search -->
        <div class="search-bar">
            <input type="text" id="searchInput" placeholder="Search by company, city, postcode...">
        </div>

        <!-- Table -->
        <div class="table-wrapper">
            <div class="table-scroll">
                <table>
                    <thead>
                        <tr>
                            <th>Logo</th>
                            <th>Company</th>
                            <th>Type</th>
                            <th>Email</th>
                            <th>Phone</th>
                            <th>City</th>
                            <th>Postcode</th>
                            <th>Services</th>
                            <th>Pricing</th>
                            <th>Products</th>
                            <th>Submitted</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody id="tableBody"></tbody>
                </table>
            </div>
            <div class="empty-state" id="emptyState" style="display:none;">
                <div class="empty-state__icon">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#AAA59D" stroke-width="1.5"><path d="M13 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V9z" stroke-linecap="round" stroke-linejoin="round"/><polyline points="13 2 13 9 20 9" stroke-linecap="round" stroke-linejoin="round"/></svg>
                </div>
                <div class="empty-state__title">No submissions yet</div>
                <div class="empty-state__text">Stockist registrations will appear here once submitted.</div>
            </div>
        </div>
    </div>

    <!-- Delete confirm modal -->
    <div class="modal-overlay" id="deleteModal">
        <div class="modal-card">
            <h3>Delete Submission?</h3>
            <p>This will permanently remove <strong id="deleteCompanyName"></strong> from the list.</p>
            <div class="modal-actions">
                <button class="btn btn--secondary" id="btnDeleteCancel">Cancel</button>
                <button class="btn btn--danger" id="btnDeleteConfirm">Delete</button>
            </div>
        </div>
    </div>

    <!-- Clear all confirm modal -->
    <div class="modal-overlay" id="clearModal">
        <div class="modal-card">
            <h3>Clear All Submissions?</h3>
            <p>This will permanently delete <strong>all stockist submissions</strong>. This cannot be undone.</p>
            <div class="modal-actions">
                <button class="btn btn--secondary" id="btnClearCancel">Cancel</button>
                <button class="btn btn--danger" id="btnClearConfirm">Delete All</button>
            </div>
        </div>
    </div>

    <footer class="footer">
        <span class="footer__text">&copy; 2026 Adams Gas. All rights reserved.</span>
    </footer>
    </div><!-- /adminContent -->

    <script src="<?php echo esc_url(AGSF_PLUGIN_URL . 'assets/js/admin-auth.js'); ?>"></script>
    <script src="<?php echo esc_url(AGSF_PLUGIN_URL . 'assets/js/admin-panel.js'); ?>"></script>
</body>
</html>
