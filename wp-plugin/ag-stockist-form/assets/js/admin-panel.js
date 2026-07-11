    (function() {
        'use strict';

        const STORAGE_KEY = 'adamsgas_stockists';
        const tableBody = document.getElementById('tableBody');
        const emptyState = document.getElementById('emptyState');
        const searchInput = document.getElementById('searchInput');

        let entries = [];
        let pendingDeleteId = null;

        function loadEntries() {
            entries = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
            // Sort newest first
            entries.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
        }

        function updateStats() {
            const now = new Date();
            const todayStr = now.toISOString().slice(0, 10);
            const weekAgo = new Date(now - 7 * 24 * 60 * 60 * 1000);

            document.getElementById('statTotal').textContent = entries.length;
            document.getElementById('statToday').textContent =
                entries.filter(e => e.timestamp && e.timestamp.slice(0, 10) === todayStr).length;
            document.getElementById('statWeek').textContent =
                entries.filter(e => e.timestamp && new Date(e.timestamp) >= weekAgo).length;
        }

        function renderTable(filter = '') {
            const q = filter.toLowerCase().trim();
            const matchArray = (arr) =>
                Array.isArray(arr) && arr.some(item => (item || '').toLowerCase().includes(q));
            const matchDepots = (locations) =>
                Array.isArray(locations) &&
                locations.some(location => Object.values(location || {}).some(value => (value || '').toString().toLowerCase().includes(q)));
            const getEmail = (entry) => ((entry.email || entry.contactEmail || entry.businessEmail || '').trim());
            const filtered = q
                ? entries.filter(e =>
                    (e.companyName || '').toLowerCase().includes(q) ||
                    (e.city || '').toLowerCase().includes(q) ||
                    (e.postcode || '').toLowerCase().includes(q) ||
                    (e.county || '').toLowerCase().includes(q) ||
                    getEmail(e).toLowerCase().includes(q) ||
                    (e.businessType || '').toLowerCase().includes(q) ||
                    (e.pricingModel || '').toLowerCase().includes(q) ||
                    (e.gasCoverage || '').toLowerCase().includes(q) ||
                    (e.companyLogoName || '').toLowerCase().includes(q) ||
                    matchArray(e.gasTypes) ||
                    matchArray(e.cylinderSizes) ||
                    matchArray(e.equipmentSales) ||
                    matchArray(e.otherGasesSupplied) ||
                    matchDepots(e.depotLocations)
                )
                : entries;

            if (filtered.length === 0) {
                tableBody.innerHTML = '';
                emptyState.style.display = 'block';
                return;
            }

            emptyState.style.display = 'none';

            tableBody.innerHTML = filtered.map(e => {
                const date = e.timestamp
                    ? new Date(e.timestamp).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
                    : '—';
                const email = getEmail(e);

                // Service badges
                const services = [];
                if (e.offersDelivery) services.push('<span class="badge badge--delivery">Delivery</span>');
                if (e.offersCollection) services.push('<span class="badge badge--collection">Collection</span>');
                if (Array.isArray(e.equipmentSales) && e.equipmentSales.length) {
                    services.push(`<span class="badge badge--equipment" title="${esc(e.equipmentSales.join(', '))}">Equipment ${e.equipmentSales.length}</span>`);
                }
                if (Array.isArray(e.otherGasesSupplied) && e.otherGasesSupplied.length) {
                    services.push(`<span class="badge badge--other-gases" title="${esc(e.otherGasesSupplied.join(', '))}">Other Gases ${e.otherGasesSupplied.length}</span>`);
                }
                const depotLocations = Array.isArray(e.depotLocations) ? e.depotLocations : [];
                if (depotLocations.length) {
                    const depotLabel = depotLocations
                        .map(location => location.locationName || location.address1 || location.city || location.postcode || 'Depot')
                        .filter(Boolean)
                        .join(', ');
                    services.push(`<span class="badge badge--depots" title="${esc(depotLabel)}">Depots ${depotLocations.length}</span>`);
                }
                const serviceHtml = services.length ? services.join('') : '<span style="color:var(--mid-gray)">—</span>';

                // Gas types count
                const gasCoverage = e.gasCoverage || '';
                const gasTypes = Array.isArray(e.gasTypes) ? e.gasTypes : [];
                const cylinderSizes = Array.isArray(e.cylinderSizes) ? e.cylinderSizes : [];
                const productHtml = gasCoverage || gasTypes.length || cylinderSizes.length
                    ? `<span title="${esc(gasCoverage ? `Coverage: ${gasCoverage}` : '')}${gasCoverage && (gasTypes.length || cylinderSizes.length) ? ' | ' : ''}${esc(gasTypes.join(', '))}${gasTypes.length && cylinderSizes.length ? ' | ' : ''}${esc(cylinderSizes.join(', '))}">${esc(gasCoverage || 'Custom')} · ${gasTypes.length} categor${gasTypes.length === 1 ? 'y' : 'ies'} / ${cylinderSizes.length} size${cylinderSizes.length === 1 ? '' : 's'}</span>`
                    : '—';
                const logoHtml = e.companyLogoData
                    ? `<div class="logo-cell" title="${esc(e.companyLogoName || 'Company logo')}"><img src="${esc(e.companyLogoData)}" alt="${esc((e.companyName || 'Company') + ' logo')}"></div>`
                    : '<div class="logo-cell logo-cell--empty">—</div>';

                return `<tr>
                    <td class="td-logo">${logoHtml}</td>
                    <td class="td-company" title="${esc(e.companyName)}">${esc(e.companyName)}</td>
                    <td class="td-type">${esc(e.businessType || '—')}</td>
                    <td title="${esc(email || 'No email provided')}">${esc(email || 'No email provided')}</td>
                    <td>${esc(e.phone)}</td>
                    <td>${esc(e.city)}</td>
                    <td><strong>${esc(e.postcode)}</strong></td>
                    <td><div class="service-badges">${serviceHtml}</div></td>
                    <td><span class="badge badge--pricing">${esc(e.pricingModel || '—')}</span></td>
                    <td>${productHtml}</td>
                    <td class="td-date">${date}</td>
                    <td class="td-actions">
                        <button class="btn-delete" data-id="${e.id}" title="Delete">
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2 4h12M5.33 4V2.67a1.33 1.33 0 011.34-1.34h2.66a1.33 1.33 0 011.34 1.34V4m2 0v9.33a1.33 1.33 0 01-1.34 1.34H4.67a1.33 1.33 0 01-1.34-1.34V4h9.34z" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>
                        </button>
                    </td>
                </tr>`;
            }).join('');

            // Bind delete buttons
            tableBody.querySelectorAll('.btn-delete').forEach(btn => {
                btn.addEventListener('click', () => {
                    pendingDeleteId = btn.dataset.id;
                    const entry = entries.find(e => e.id === pendingDeleteId);
                    document.getElementById('deleteCompanyName').textContent = entry ? entry.companyName : 'this entry';
                    document.getElementById('deleteModal').classList.add('modal-overlay--visible');
                });
            });
        }

        function esc(str) {
            const el = document.createElement('span');
            el.textContent = str || '';
            return el.innerHTML;
        }

        // ---- CSV Export ----
        document.getElementById('btnExport').addEventListener('click', () => {
            if (entries.length === 0) return;

            const headers = [
                'Company Name', 'Email', 'Phone', 'Address Line 1',
                'City / Town', 'County / Region', 'Postcode', 'Country',
                'Latitude', 'Longitude',
                'Business Type', 'Website', 'Company Logo File', 'Has Company Logo',
                'Offers Delivery', 'Delivery Radius (miles)',
                'Offers Collection', 'Has Additional Locations', 'Additional Locations Count', 'Additional Locations',
                'Equipment Sales', 'Other Gases Supplied',
                'Pricing Model', 'Gas Coverage', 'Gas Types', 'Cylinder Sizes',
                'Opening Hours', 'Payment Methods', 'Submitted'
            ];

            const formatHours = (h) => {
                if (!h || typeof h !== 'object') return '';
                return Object.entries(h).map(([day, val]) =>
                    val.closed ? `${day}: Closed` : `${day}: ${val.open}-${val.close}`
                ).join('; ');
            };
            const formatDepots = (locations) => {
                if (!Array.isArray(locations) || !locations.length) return '';
                return locations.map(location => {
                    const parts = [
                        location.locationName,
                        location.address1,
                        location.city,
                        location.postcode,
                        location.phone,
                        location.email,
                        location.notes,
                    ].filter(Boolean);
                    return parts.join(' / ');
                }).join(' | ');
            };

            const rows = entries.map(e => [
                e.companyName, (e.email || e.contactEmail || e.businessEmail || ''), e.phone, e.address1,
                e.city, e.county, e.postcode, e.country,
                e.latitude, e.longitude,
                e.businessType || '', e.website || '', e.companyLogoName || '', e.companyLogoData ? 'Yes' : 'No',
                e.offersDelivery ? 'Yes' : 'No', e.deliveryRadius || '',
                e.offersCollection ? 'Yes' : 'No',
                e.hasAdditionalLocations ? 'Yes' : 'No',
                Array.isArray(e.depotLocations) ? String(e.depotLocations.length) : '0',
                formatDepots(e.depotLocations),
                Array.isArray(e.equipmentSales) ? e.equipmentSales.join(', ') : '',
                Array.isArray(e.otherGasesSupplied) ? e.otherGasesSupplied.join(', ') : '',
                e.pricingModel || '',
                e.gasCoverage || '',
                Array.isArray(e.gasTypes) ? e.gasTypes.join(', ') : '',
                Array.isArray(e.cylinderSizes) ? e.cylinderSizes.join(', ') : '',
                formatHours(e.openingHours),
                Array.isArray(e.paymentMethods) ? e.paymentMethods.join(', ') : '',
                e.timestamp ? new Date(e.timestamp).toISOString() : ''
            ]);

            const csvContent = [headers, ...rows]
                .map(row => row.map(cell => `"${(cell || '').replace(/"/g, '""')}"`).join(','))
                .join('\n');

            const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `adams-gas-stockists-${new Date().toISOString().slice(0,10)}.csv`;
            a.click();
            URL.revokeObjectURL(url);
        });

        // ---- Delete single ----
        document.getElementById('btnDeleteConfirm').addEventListener('click', () => {
            if (pendingDeleteId) {
                entries = entries.filter(e => e.id !== pendingDeleteId);
                localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
                pendingDeleteId = null;
                document.getElementById('deleteModal').classList.remove('modal-overlay--visible');
                updateStats();
                renderTable(searchInput.value);
            }
        });

        document.getElementById('btnDeleteCancel').addEventListener('click', () => {
            pendingDeleteId = null;
            document.getElementById('deleteModal').classList.remove('modal-overlay--visible');
        });

        // ---- Clear all ----
        document.getElementById('btnClearAll').addEventListener('click', () => {
            if (entries.length === 0) return;
            document.getElementById('clearModal').classList.add('modal-overlay--visible');
        });

        document.getElementById('btnClearConfirm').addEventListener('click', () => {
            localStorage.removeItem(STORAGE_KEY);
            entries = [];
            document.getElementById('clearModal').classList.remove('modal-overlay--visible');
            updateStats();
            renderTable();
        });

        document.getElementById('btnClearCancel').addEventListener('click', () => {
            document.getElementById('clearModal').classList.remove('modal-overlay--visible');
        });

        // ---- Search ----
        searchInput.addEventListener('input', () => {
            renderTable(searchInput.value);
        });

        // ---- Init ----
        loadEntries();
        updateStats();
        renderTable();

    })();
