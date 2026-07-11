    (function() {
        'use strict';

        const STORAGE_KEY = 'adamsgas_stockists';
        const DRAFT_KEY = 'adamsgas_stockist_draft_v1';
        const form = document.getElementById('stockistForm');
        const btnLookup = document.getElementById('btnLookup');
        const btnSubmit = document.getElementById('btnSubmit');
        const successOverlay = document.getElementById('successOverlay');
        const btnSuccessClose = document.getElementById('btnSuccessClose');
        const completionPercentEl = document.getElementById('completionPercent');
        const completionFillEl = document.getElementById('completionFill');
        const requiredRemainingEl = document.getElementById('requiredRemaining');
        const btnNextRequired = document.getElementById('btnNextRequired');
        const sectionJumpEl = document.getElementById('sectionJump');
        const draftStatusEl = document.getElementById('draftStatus');
        const hoursGridEl = document.getElementById('hoursGrid');
        const hoursErrorEl = document.getElementById('hoursError');
        const companyLogoInput = document.getElementById('companyLogo');
        const companyLogoDataInput = document.getElementById('companyLogoData');
        const companyLogoNameInput = document.getElementById('companyLogoName');
        const logoPreviewEl = document.getElementById('logoPreview');
        const logoPreviewImageEl = document.getElementById('logoPreviewImage');
        const logoPreviewNameEl = document.getElementById('logoPreviewName');
        const btnRemoveLogo = document.getElementById('btnRemoveLogo');
        const gasTypesGridEl = document.getElementById('gasTypesGrid');
        const gasTypesSearchEl = document.getElementById('gasTypesSearch');
        const btnGasTypesSelectAll = document.getElementById('btnGasTypesSelectAll');
        const btnGasTypesClearAll = document.getElementById('btnGasTypesClearAll');
        const hasAdditionalLocationsInput = document.getElementById('hasAdditionalLocations');
        const additionalLocationsField = document.getElementById('additionalLocationsField');
        const depotListEl = document.getElementById('depotList');
        const btnAddDepot = document.getElementById('btnAddDepot');
        const depotItemTemplate = document.getElementById('depotItemTemplate');
        const sectionEls = [...document.querySelectorAll('.form-section')];

        const requiredFieldOrder = [
            'companyName',
            'email',
            'phone',
            'address1',
            'city',
            'postcode',
            'latitude',
            'longitude',
        ];

        // ---- Field references ----
        const fields = {
            companyName: document.getElementById('companyName'),
            email:       document.getElementById('email'),
            phone:       document.getElementById('phone'),
            address1:    document.getElementById('address1'),
            city:        document.getElementById('city'),
            county:      document.getElementById('county'),
            postcode:    document.getElementById('postcode'),
            country:     document.getElementById('country'),
            latitude:    document.getElementById('latitude'),
            longitude:   document.getElementById('longitude'),
        };

        const sectionMeta = sectionEls.map((el, index) => ({
            el,
            id: el.id || `section-${index + 1}`,
            label: el.dataset.sectionLabel || el.querySelector('.section-title')?.textContent?.trim() || `Section ${index + 1}`,
            required: el.dataset.requiredSection === 'true',
        }));

        const optionalSectionDefaults = new Map(
            sectionMeta
                .filter(meta => !meta.required)
                .map(meta => [meta.id, serializeSectionState(meta.el)])
        );

        const sectionChips = new Map();
        let draftSaveTimer = null;

        // ---- Validation rules ----
        const validators = {
            companyName: v => v.trim().length > 0,
            email:       v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
            phone:       v => /^[\d\s\+\-\(\)]{7,20}$/.test(v.trim()),
            address1:    v => v.trim().length > 0,
            city:        v => v.trim().length > 0,
            postcode:    v => /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i.test(v.trim()),
            latitude:    v => { const n = parseFloat(v); return !isNaN(n) && n >= -90 && n <= 90; },
            longitude:   v => { const n = parseFloat(v); return !isNaN(n) && n >= -180 && n <= 180; },
        };

        function hasAtLeastOneOpenDay() {
            return [...document.querySelectorAll('[data-hours-toggle]')].some(toggle => toggle.checked);
        }

        function setHoursError(isVisible) {
            if (!hoursGridEl || !hoursErrorEl) return;
            hoursGridEl.classList.toggle('hours-grid--error', isVisible);
            hoursErrorEl.classList.toggle('hours-error--visible', isVisible);
        }

        function getMultiSelectValues(groupName) {
            return [...document.querySelectorAll(`input[name="${groupName}"]:checked`)].map(option => option.value);
        }

        function setMultiSelectValues(groupName, values) {
            const selected = new Set(Array.isArray(values) ? values : []);
            document.querySelectorAll(`input[name="${groupName}"]`).forEach(option => {
                option.checked = selected.has(option.value);
            });
            updateMultiSelectSummary(groupName);
        }

        function updateMultiSelectSummary(groupName) {
            const root = document.getElementById(groupName);
            if (!root) return;
            const summary = root.querySelector('.multi-select__summary');
            if (!summary) return;

            const selected = getMultiSelectValues(groupName);
            const placeholder = summary.dataset.placeholder || 'Select one or more options';

            if (!selected.length) {
                summary.textContent = placeholder;
                summary.classList.add('is-placeholder');
                return;
            }

            summary.classList.remove('is-placeholder');
            summary.textContent = selected.length <= 2 ? selected.join(', ') : `${selected.length} selected`;
        }

        function clearLogoState() {
            companyLogoInput.value = '';
            companyLogoDataInput.value = '';
            companyLogoNameInput.value = '';
            logoPreviewImageEl.removeAttribute('src');
            logoPreviewNameEl.textContent = '';
            logoPreviewEl.style.display = 'none';
        }

        function applyLogoPreview(dataUrl, fileName) {
            if (!dataUrl) {
                clearLogoState();
                return;
            }
            companyLogoDataInput.value = dataUrl;
            companyLogoNameInput.value = fileName || '';
            logoPreviewImageEl.src = dataUrl;
            logoPreviewNameEl.textContent = fileName || 'Uploaded logo';
            logoPreviewEl.style.display = 'flex';
        }

        function formatUkPostcode(value) {
            const compact = (value || '').toUpperCase().replace(/\s+/g, '');
            if (compact.length <= 3) return compact;
            return compact.slice(0, -3) + ' ' + compact.slice(-3);
        }

        function filterGasTypeCards(query) {
            if (!gasTypesGridEl) return;
            const q = (query || '').trim().toLowerCase();
            gasTypesGridEl.querySelectorAll('.checkbox-card').forEach(card => {
                const label = card.querySelector('.checkbox-card__label');
                const text = (label ? label.textContent : '').trim().toLowerCase();
                const visible = !q || text.includes(q);
                card.classList.toggle('checkbox-card--hidden', !visible);
            });
        }

        function enforceGasCoverageRules() {
            const coverage = document.querySelector('input[name="gasCoverage"]:checked')?.value || '';
            let restrictedValues = null;
            if (coverage === 'CO2') restrictedValues = ['CO2 Bottles'];
            if (coverage === 'Calor Gas Only') restrictedValues = ['Calor Gas'];

            const gasTypeInputs = [...document.querySelectorAll('input[name="gasTypes"]')];

            if (restrictedValues) {
                const allowed = new Set(restrictedValues);
                gasTypeInputs.forEach(input => {
                    const isAllowed = allowed.has(input.value);
                    input.checked = isAllowed;
                    input.disabled = true;
                    const card = input.closest('.checkbox-card');
                    if (card) card.classList.remove('checkbox-card--hidden');
                });
                if (gasTypesSearchEl) gasTypesSearchEl.value = '';
            } else {
                gasTypeInputs.forEach(input => {
                    input.disabled = false;
                });
            }

            if (btnGasTypesSelectAll) btnGasTypesSelectAll.disabled = !!restrictedValues;
            if (btnGasTypesClearAll) btnGasTypesClearAll.disabled = !!restrictedValues;
            if (gasTypesSearchEl) {
                gasTypesSearchEl.disabled = !!restrictedValues;
                filterGasTypeCards(restrictedValues ? '' : gasTypesSearchEl.value);
            }
        }

        function updateAdditionalLocationsVisibility() {
            if (!additionalLocationsField || !hasAdditionalLocationsInput) return;
            additionalLocationsField.classList.toggle('conditional-field--visible', hasAdditionalLocationsInput.checked);
        }

        function collectDepotLocations() {
            if (!depotListEl) return [];
            return [...depotListEl.querySelectorAll('.depot-item')]
                .map(item => {
                    const get = (key) => (item.querySelector(`[data-depot-key="${key}"]`)?.value || '').trim();
                    return {
                        locationName: get('locationName'),
                        address1: get('address1'),
                        city: get('city'),
                        postcode: formatUkPostcode(get('postcode')),
                        phone: get('phone'),
                        email: get('email'),
                        notes: get('notes'),
                    };
                })
                .filter(location => Object.values(location).some(Boolean));
        }

        function addDepotLocationItem(initialData = {}) {
            if (!depotListEl || !depotItemTemplate) return null;
            const fragment = depotItemTemplate.content.cloneNode(true);
            const item = fragment.querySelector('.depot-item');
            if (!item) return null;

            const read = (key) => (initialData && typeof initialData[key] === 'string' ? initialData[key] : '');
            item.querySelectorAll('[data-depot-key]').forEach(input => {
                const key = input.dataset.depotKey;
                if (!key) return;
                input.value = key === 'postcode' ? formatUkPostcode(read(key)) : read(key);
            });

            const removeBtn = item.querySelector('[data-action="remove-depot"]');
            if (removeBtn) {
                removeBtn.addEventListener('click', () => {
                    item.remove();
                    scheduleDraftSave();
                    refreshExperience();
                });
            }

            depotListEl.appendChild(item);
            return item;
        }

        function restoreDepotLocations(locations) {
            if (!depotListEl) return;
            depotListEl.innerHTML = '';
            const list = Array.isArray(locations) ? locations : [];
            list.forEach(location => addDepotLocationItem(location));
            if (hasAdditionalLocationsInput && hasAdditionalLocationsInput.checked && !depotListEl.children.length) {
                addDepotLocationItem();
            }
        }

        // ---- Clear error on input ----
        Object.keys(fields).forEach(key => {
            fields[key].addEventListener('input', () => {
                clearFieldError(key);
            });
        });

        fields.postcode.addEventListener('blur', () => {
            fields.postcode.value = formatUkPostcode(fields.postcode.value);
            refreshExperience();
            scheduleDraftSave();
        });

        companyLogoInput.addEventListener('change', () => {
            const file = companyLogoInput.files && companyLogoInput.files[0];
            if (!file) {
                clearLogoState();
                scheduleDraftSave();
                return;
            }

            const maxFileSizeBytes = 2 * 1024 * 1024;
            if (file.size > maxFileSizeBytes) {
                alert('Logo file is too large. Please use a file smaller than 2MB.');
                clearLogoState();
                scheduleDraftSave();
                return;
            }

            const reader = new FileReader();
            reader.onload = () => {
                const dataUrl = typeof reader.result === 'string' ? reader.result : '';
                applyLogoPreview(dataUrl, file.name);
                scheduleDraftSave();
                refreshExperience();
            };
            reader.readAsDataURL(file);
        });

        btnRemoveLogo.addEventListener('click', () => {
            clearLogoState();
            scheduleDraftSave();
            refreshExperience();
        });

        if (hasAdditionalLocationsInput) {
            hasAdditionalLocationsInput.addEventListener('change', () => {
                updateAdditionalLocationsVisibility();
                if (hasAdditionalLocationsInput.checked && depotListEl && !depotListEl.children.length) {
                    addDepotLocationItem();
                }
                scheduleDraftSave();
                refreshExperience();
            });
        }

        if (btnAddDepot) {
            btnAddDepot.addEventListener('click', () => {
                addDepotLocationItem();
                scheduleDraftSave();
                refreshExperience();
            });
        }

        if (depotListEl) {
            depotListEl.addEventListener('focusin', (event) => {
                const section = event.target.closest('.form-section');
                if (section) setActiveSection(section);
            });
            depotListEl.addEventListener('input', () => {
                scheduleDraftSave();
                refreshExperience();
            });
            depotListEl.addEventListener('change', () => {
                scheduleDraftSave();
                refreshExperience();
            });
        }

        ['equipmentSales', 'otherGasesSupplied'].forEach(groupName => {
            document.querySelectorAll(`input[name="${groupName}"]`).forEach(input => {
                input.addEventListener('change', () => {
                    updateMultiSelectSummary(groupName);
                });
            });
        });

        document.querySelectorAll('.multi-select').forEach(dropdown => {
            dropdown.addEventListener('toggle', () => {
                if (!dropdown.open) return;
                document.querySelectorAll('.multi-select').forEach(other => {
                    if (other !== dropdown) other.removeAttribute('open');
                });
            });
        });

        document.addEventListener('click', (event) => {
            document.querySelectorAll('.multi-select[open]').forEach(dropdown => {
                if (!dropdown.contains(event.target)) {
                    dropdown.removeAttribute('open');
                }
            });
        });

        function getControlTrackingId(el, index) {
            const explicitId = el.name || el.id;
            if (explicitId) return explicitId;

            const row = el.closest('.hours-row');
            if (row) {
                const day = row.dataset.day || `row${index}`;
                if (el.hasAttribute('data-hours-toggle')) return `hours-${day}-toggle`;
                if (el.hasAttribute('data-open')) return `hours-${day}-open`;
                if (el.hasAttribute('data-close')) return `hours-${day}-close`;
            }

            return `anon-control-${index}`;
        }

        function serializeSectionState(section) {
            const state = [];
            section.querySelectorAll('input, select, textarea').forEach((el, index) => {
                if (el.dataset.uiControl === 'true') return;
                const id = getControlTrackingId(el, index);
                if (el.type === 'checkbox' || el.type === 'radio') {
                    state.push(`${id}:${el.checked ? 1 : 0}`);
                } else {
                    state.push(`${id}:${el.value.trim()}`);
                }
            });
            return state.join('|');
        }

        function sectionHasUserChanges(section) {
            const defaultState = optionalSectionDefaults.get(section.id);
            if (!defaultState) return false;
            return serializeSectionState(section) !== defaultState;
        }

        function requiredSectionComplete(section) {
            if (section.id === 'section-opening-hours') {
                return hasAtLeastOneOpenDay();
            }

            const requiredInputs = [...section.querySelectorAll('[required]')];
            if (!requiredInputs.length) return true;
            return requiredInputs.every(input => {
                const key = Object.keys(fields).find(fieldKey => fields[fieldKey] === input);
                if (key && validators[key]) return validators[key](input.value);
                return input.value.trim().length > 0;
            });
        }

        function updateDraftStatus(text) {
            if (!draftStatusEl) return;
            draftStatusEl.textContent = text;
        }

        function setActiveSection(section) {
            if (!section) return;
            sectionEls.forEach(el => el.classList.toggle('form-section--active', el === section));
            sectionChips.forEach((chip, id) => {
                chip.classList.toggle('is-active', id === section.id);
            });
        }

        function updateSectionStateUI() {
            sectionMeta.forEach(meta => {
                const complete = meta.required ? requiredSectionComplete(meta.el) : sectionHasUserChanges(meta.el);
                meta.el.classList.toggle('form-section--done', complete);

                const chip = sectionChips.get(meta.id);
                if (!chip) return;
                chip.classList.toggle('is-complete', complete);
                chip.classList.toggle('is-required', meta.required);
            });
        }

        function updateProgressUI() {
            const completedRequiredFields = requiredFieldOrder.filter(key => validators[key](fields[key].value)).length;
            const openingHoursComplete = hasAtLeastOneOpenDay() ? 1 : 0;
            const completedRequired = completedRequiredFields + openingHoursComplete;
            const totalRequired = requiredFieldOrder.length + 1;
            const remaining = totalRequired - completedRequired;
            const pct = Math.round((completedRequired / totalRequired) * 100);

            completionPercentEl.textContent = `${pct}%`;
            completionFillEl.style.width = `${pct}%`;
            requiredRemainingEl.textContent = String(remaining);

            if (remaining > 0) {
                btnNextRequired.textContent = `Jump to next required field (${remaining} left)`;
            } else {
                btnNextRequired.textContent = 'All required complete - review & submit';
            }
        }

        function refreshExperience() {
            updateProgressUI();
            updateSectionStateUI();
        }

        function focusAndRevealField(input) {
            if (!input) return;
            const section = input.closest('.form-section');
            if (section) setActiveSection(section);
            input.scrollIntoView({ behavior: 'smooth', block: 'center' });
            input.focus({ preventScroll: true });
            input.classList.add('field__input--spotlight');
            setTimeout(() => input.classList.remove('field__input--spotlight'), 950);
        }

        function jumpToNextRequiredField() {
            const nextMissingKey = requiredFieldOrder.find(key => !validators[key](fields[key].value));
            if (nextMissingKey) {
                focusAndRevealField(fields[nextMissingKey]);
            } else if (!hasAtLeastOneOpenDay()) {
                setActiveSection(document.getElementById('section-opening-hours'));
                document.getElementById('section-opening-hours').scrollIntoView({ behavior: 'smooth', block: 'start' });
                const firstHoursToggle = document.querySelector('#section-opening-hours [data-hours-toggle]');
                if (firstHoursToggle) {
                    firstHoursToggle.focus({ preventScroll: true });
                    firstHoursToggle.classList.add('field__input--spotlight');
                    setTimeout(() => firstHoursToggle.classList.remove('field__input--spotlight'), 950);
                }
            } else {
                const submitSection = document.querySelector('.form-submit');
                submitSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
                btnSubmit.focus({ preventScroll: true });
            }
        }

        function buildSectionJump() {
            sectionMeta.forEach((meta, index) => {
                const chip = document.createElement('button');
                chip.type = 'button';
                chip.className = 'experience-chip';
                chip.textContent = `${String(index + 1).padStart(2, '0')} ${meta.label}`;
                chip.setAttribute('aria-label', `Go to ${meta.label}`);
                chip.addEventListener('click', () => {
                    meta.el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    setActiveSection(meta.el);
                });
                sectionJumpEl.appendChild(chip);
                sectionChips.set(meta.id, chip);
            });
        }

        function setFieldError(fieldName) {
            const input = fields[fieldName];
            const error = document.getElementById(fieldName + 'Error');
            if (input) input.classList.add('field__input--error');
            if (error) error.classList.add('field__error--visible');
        }

        function clearFieldError(fieldName) {
            const input = fields[fieldName];
            const error = document.getElementById(fieldName + 'Error');
            if (input) input.classList.remove('field__input--error');
            if (error) error.classList.remove('field__error--visible');
        }

        function validateAll() {
            let valid = true;
            let firstError = null;

            Object.keys(validators).forEach(key => {
                const val = fields[key].value;
                if (!validators[key](val)) {
                    setFieldError(key);
                    valid = false;
                    if (!firstError) firstError = fields[key];
                } else {
                    clearFieldError(key);
                }
            });

            if (!hasAtLeastOneOpenDay()) {
                setHoursError(true);
                valid = false;
                if (!firstError) {
                    firstError = document.querySelector('#section-opening-hours [data-hours-toggle]');
                }
            } else {
                setHoursError(false);
            }

            if (firstError) {
                focusAndRevealField(firstError);
            }

            refreshExperience();
            return valid;
        }

        function updateDeliveryVisibility() {
            const deliveryToggle = document.getElementById('offersDelivery');
            const deliveryRadiusField = document.getElementById('deliveryRadiusField');
            deliveryRadiusField.classList.toggle('conditional-field--visible', deliveryToggle.checked);
        }

        function applyOpeningHours(hoursData) {
            if (!hoursData || typeof hoursData !== 'object') return;
            document.querySelectorAll('.hours-row').forEach(row => {
                const day = row.dataset.day;
                const toggle = row.querySelector('[data-hours-toggle]');
                const openInput = row.querySelector('[data-open]');
                const closeInput = row.querySelector('[data-close]');
                const entry = hoursData[day];

                if (!entry) return;

                if (entry.closed) {
                    toggle.checked = false;
                    row.classList.add('hours-row--closed');
                    return;
                }

                toggle.checked = true;
                row.classList.remove('hours-row--closed');
                if (entry.open) openInput.value = entry.open;
                if (entry.close) closeInput.value = entry.close;
            });
        }

        function collectDraftData() {
            return {
                savedAt: new Date().toISOString(),
                fields: Object.fromEntries(Object.entries(fields).map(([key, el]) => [key, el.value])),
                businessType: document.getElementById('businessType').value,
                website: document.getElementById('website').value,
                companyLogoData: companyLogoDataInput.value,
                companyLogoName: companyLogoNameInput.value,
                offersDelivery: document.getElementById('offersDelivery').checked,
                deliveryRadius: document.getElementById('deliveryRadius').value,
                offersCollection: document.getElementById('offersCollection').checked,
                hasAdditionalLocations: hasAdditionalLocationsInput ? hasAdditionalLocationsInput.checked : false,
                depotLocations: collectDepotLocations(),
                equipmentSales: getMultiSelectValues('equipmentSales'),
                otherGasesSupplied: getMultiSelectValues('otherGasesSupplied'),
                pricingModel: document.querySelector('input[name="pricingModel"]:checked')?.value || '',
                gasCoverage: document.querySelector('input[name="gasCoverage"]:checked')?.value || '',
                gasTypes: [...document.querySelectorAll('input[name="gasTypes"]:checked')].map(cb => cb.value),
                cylinderSizes: [...document.querySelectorAll('input[name="cylinderSizes"]:checked')].map(cb => cb.value),
                paymentMethods: [...document.querySelectorAll('input[name="paymentMethods"]:checked')].map(cb => cb.value),
                openingHours: collectOpeningHours(),
            };
        }

        function saveDraft() {
            const draft = collectDraftData();
            localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
            const savedTime = new Date(draft.savedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            updateDraftStatus(`Draft saved at ${savedTime}`);
        }

        function scheduleDraftSave() {
            clearTimeout(draftSaveTimer);
            draftSaveTimer = setTimeout(saveDraft, 260);
        }

        function clearDraft(message) {
            localStorage.removeItem(DRAFT_KEY);
            updateDraftStatus(message || 'Draft not saved yet');
        }

        function restoreDraftIfAny() {
            const raw = localStorage.getItem(DRAFT_KEY);
            if (!raw) {
                updateDraftStatus('Draft not saved yet');
                return;
            }

            try {
                const draft = JSON.parse(raw);
                if (!draft || typeof draft !== 'object') {
                    clearDraft('Draft not saved yet');
                    return;
                }

                Object.entries(draft.fields || {}).forEach(([key, value]) => {
                    if (!fields[key]) return;
                    fields[key].value = value || '';
                });

                if (typeof draft.businessType === 'string') {
                    document.getElementById('businessType').value = draft.businessType;
                }
                if (typeof draft.website === 'string') {
                    document.getElementById('website').value = draft.website;
                }

                document.getElementById('offersDelivery').checked = !!draft.offersDelivery;
                document.getElementById('deliveryRadius').value = draft.deliveryRadius || '';
                document.getElementById('offersCollection').checked = !!draft.offersCollection;
                if (hasAdditionalLocationsInput) {
                    hasAdditionalLocationsInput.checked = !!draft.hasAdditionalLocations;
                }
                restoreDepotLocations(draft.depotLocations);
                updateAdditionalLocationsVisibility();
                setMultiSelectValues('equipmentSales', draft.equipmentSales);
                setMultiSelectValues('otherGasesSupplied', draft.otherGasesSupplied);
                applyLogoPreview(draft.companyLogoData || '', draft.companyLogoName || '');

                if (draft.pricingModel) {
                    const radio = document.querySelector(`input[name="pricingModel"][value="${draft.pricingModel}"]`);
                    if (radio) radio.checked = true;
                }
                if (draft.gasCoverage) {
                    const gasCoverageRadio = document.querySelector(`input[name="gasCoverage"][value="${draft.gasCoverage}"]`);
                    if (gasCoverageRadio) gasCoverageRadio.checked = true;
                }

                const applyCheckboxGroup = (name, values) => {
                    const selected = new Set(Array.isArray(values) ? values : []);
                    document.querySelectorAll(`input[name="${name}"]`).forEach(cb => {
                        cb.checked = selected.has(cb.value);
                    });
                };

                applyCheckboxGroup('gasTypes', draft.gasTypes);
                applyCheckboxGroup('cylinderSizes', draft.cylinderSizes);
                applyCheckboxGroup('paymentMethods', draft.paymentMethods);
                enforceGasCoverageRules();
                applyOpeningHours(draft.openingHours);

                updateDeliveryVisibility();
                const restoredAt = draft.savedAt
                    ? new Date(draft.savedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                    : 'earlier';
                updateDraftStatus(`Draft restored from ${restoredAt}`);
            } catch (err) {
                clearDraft('Draft was corrupted and has been reset');
            }
        }

        // ---- Postcode Lookup ----
        btnLookup.addEventListener('click', async () => {
            fields.postcode.value = formatUkPostcode(fields.postcode.value);
            const postcode = fields.postcode.value.trim().replace(/\s+/g, '');
            const successEl = document.getElementById('lookupSuccess');
            const errorEl = document.getElementById('lookupError');

            successEl.classList.remove('lookup-success--visible');
            errorEl.classList.remove('lookup-error--visible');

            if (!postcode) {
                fields.postcode.focus();
                setFieldError('postcode');
                return;
            }

            // Validate postcode format
            if (!/^[A-Z]{1,2}\d[A-Z\d]?\d[A-Z]{2}$/i.test(postcode)) {
                setFieldError('postcode');
                document.getElementById('lookupErrorText').textContent = 'Please enter a valid UK postcode';
                errorEl.classList.add('lookup-error--visible');
                return;
            }

            btnLookup.classList.add('btn-lookup--loading');
            btnLookup.disabled = true;

            try {
                const res = await fetch(`https://api.postcodes.io/postcodes/${encodeURIComponent(postcode)}`);
                const data = await res.json();

                if (data.status === 200 && data.result) {
                    const r = data.result;

                    // Fill latitude
                    fields.latitude.value = r.latitude.toFixed(6);
                    fields.latitude.classList.add('field__input--autofilled');
                    clearFieldError('latitude');

                    // Fill longitude
                    fields.longitude.value = r.longitude.toFixed(6);
                    fields.longitude.classList.add('field__input--autofilled');
                    clearFieldError('longitude');

                    // Optionally fill city/county if empty
                    if (!fields.city.value && r.admin_district) {
                        fields.city.value = r.admin_district;
                        fields.city.classList.add('field__input--autofilled');
                        clearFieldError('city');
                    }
                    if (!fields.county.value && (r.admin_county || r.region)) {
                        fields.county.value = r.admin_county || r.region;
                        fields.county.classList.add('field__input--autofilled');
                    }

                    // Format postcode
                    if (r.postcode) {
                        fields.postcode.value = r.postcode;
                        clearFieldError('postcode');
                    }

                    document.getElementById('lookupSuccessText').textContent =
                        `Coordinates found: ${r.latitude.toFixed(4)}, ${r.longitude.toFixed(4)}`;
                    successEl.classList.add('lookup-success--visible');

                    // Remove autofill animation class after it plays
                    setTimeout(() => {
                        document.querySelectorAll('.field__input--autofilled').forEach(el => {
                            el.classList.remove('field__input--autofilled');
                        });
                    }, 700);

                    refreshExperience();
                    scheduleDraftSave();

                } else {
                    document.getElementById('lookupErrorText').textContent =
                        'Postcode not found. Please check and try again.';
                    errorEl.classList.add('lookup-error--visible');
                }

            } catch (err) {
                document.getElementById('lookupErrorText').textContent =
                    'Network error. Please check your connection and try again.';
                errorEl.classList.add('lookup-error--visible');
            }

            btnLookup.classList.remove('btn-lookup--loading');
            btnLookup.disabled = false;
        });

        // ---- Delivery toggle: show/hide radius field ----
        const deliveryToggle = document.getElementById('offersDelivery');

        deliveryToggle.addEventListener('change', () => {
            updateDeliveryVisibility();
            refreshExperience();
            scheduleDraftSave();
        });

        // ---- Opening hours day toggles ----
        document.querySelectorAll('[data-hours-toggle]').forEach(toggle => {
            toggle.addEventListener('change', () => {
                const row = toggle.closest('.hours-row');
                row.classList.toggle('hours-row--closed', !toggle.checked);
                setHoursError(false);
                refreshExperience();
                scheduleDraftSave();
            });
        });

        // ---- Hours presets ----
        document.querySelectorAll('.hours-preset__btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const preset = btn.dataset.preset;
                document.querySelectorAll('.hours-row').forEach(row => {
                    const day = row.dataset.day;
                    const toggle = row.querySelector('[data-hours-toggle]');
                    const openInput = row.querySelector('[data-open]');
                    const closeInput = row.querySelector('[data-close]');

                    if (preset === 'standard') {
                        const isOpen = ['mon','tue','wed','thu','fri'].includes(day);
                        toggle.checked = isOpen;
                        row.classList.toggle('hours-row--closed', !isOpen);
                        openInput.value = '09:00';
                        closeInput.value = '17:00';
                    } else if (preset === 'extended') {
                        const isOpen = ['mon','tue','wed','thu','fri','sat'].includes(day);
                        toggle.checked = isOpen;
                        row.classList.toggle('hours-row--closed', !isOpen);
                        openInput.value = '08:00';
                        closeInput.value = '18:00';
                    } else if (preset === 'allWeek') {
                        toggle.checked = true;
                        row.classList.remove('hours-row--closed');
                        openInput.value = '09:00';
                        closeInput.value = '17:00';
                    }
                });
                setHoursError(false);
                refreshExperience();
                scheduleDraftSave();
            });
        });

        if (btnGasTypesSelectAll) {
            btnGasTypesSelectAll.addEventListener('click', () => {
                if (btnGasTypesSelectAll.disabled) return;
                document.querySelectorAll('input[name="gasTypes"]').forEach(cb => {
                    cb.checked = true;
                });
                refreshExperience();
                scheduleDraftSave();
            });
        }

        if (btnGasTypesClearAll) {
            btnGasTypesClearAll.addEventListener('click', () => {
                if (btnGasTypesClearAll.disabled) return;
                document.querySelectorAll('input[name="gasTypes"]').forEach(cb => {
                    cb.checked = false;
                });
                refreshExperience();
                scheduleDraftSave();
            });
        }

        if (gasTypesSearchEl) {
            gasTypesSearchEl.addEventListener('input', () => {
                filterGasTypeCards(gasTypesSearchEl.value);
            });
        }

        document.querySelectorAll('input[name="gasCoverage"]').forEach(radio => {
            radio.addEventListener('change', () => {
                enforceGasCoverageRules();
                scheduleDraftSave();
                refreshExperience();
            });
        });

        // ---- Collect opening hours helper ----
        function collectOpeningHours() {
            const hours = {};
            document.querySelectorAll('.hours-row').forEach(row => {
                const day = row.dataset.day;
                const isOpen = row.querySelector('[data-hours-toggle]').checked;
                if (isOpen) {
                    hours[day] = {
                        open: row.querySelector('[data-open]').value,
                        close: row.querySelector('[data-close]').value,
                    };
                } else {
                    hours[day] = { closed: true };
                }
            });
            return hours;
        }

        // ---- Form Submit ----
        form.addEventListener('submit', async (e) => {
            e.preventDefault();

            if (!validateAll()) return;

            btnSubmit.classList.add('btn-submit--loading');
            btnSubmit.disabled = true;

            // Brief delay for UX
            await new Promise(r => setTimeout(r, 600));

            // Collect data
            const entry = {
                id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
                timestamp: new Date().toISOString(),
                companyName: fields.companyName.value.trim(),
                email:       fields.email.value.trim(),
                phone:       fields.phone.value.trim(),
                address1:    fields.address1.value.trim(),
                city:        fields.city.value.trim(),
                county:      fields.county.value.trim(),
                postcode:    fields.postcode.value.trim().toUpperCase(),
                country:     fields.country.value,
                latitude:    fields.latitude.value.trim(),
                longitude:   fields.longitude.value.trim(),
                businessType:    document.getElementById('businessType').value,
                website:         document.getElementById('website').value.trim(),
                companyLogoData: companyLogoDataInput.value || '',
                companyLogoName: companyLogoNameInput.value || '',
                offersDelivery:  document.getElementById('offersDelivery').checked,
                deliveryRadius:  document.getElementById('deliveryRadius').value,
                offersCollection: document.getElementById('offersCollection').checked,
                hasAdditionalLocations: hasAdditionalLocationsInput ? hasAdditionalLocationsInput.checked : false,
                depotLocations: hasAdditionalLocationsInput && hasAdditionalLocationsInput.checked ? collectDepotLocations() : [],
                equipmentSales:  getMultiSelectValues('equipmentSales'),
                otherGasesSupplied: getMultiSelectValues('otherGasesSupplied'),
                pricingModel:    document.querySelector('input[name="pricingModel"]:checked')?.value || '',
                gasCoverage:     document.querySelector('input[name="gasCoverage"]:checked')?.value || '',
                gasTypes:        [...document.querySelectorAll('input[name="gasTypes"]:checked')].map(cb => cb.value),
                cylinderSizes:   [...document.querySelectorAll('input[name="cylinderSizes"]:checked')].map(cb => cb.value),
                openingHours:    collectOpeningHours(),
                paymentMethods:  [...document.querySelectorAll('input[name="paymentMethods"]:checked')].map(cb => cb.value),
            };

            // Save to localStorage
            const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
            existing.push(entry);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
            clearDraft('Draft cleared after successful submission');

            // Show success
            successOverlay.classList.add('success-overlay--visible');

            btnSubmit.classList.remove('btn-submit--loading');
            btnSubmit.disabled = false;
        });

        // ---- Success Close ----
        btnSuccessClose.addEventListener('click', () => {
            successOverlay.classList.remove('success-overlay--visible');
            form.reset();
            // Reset dropdowns to default
            fields.country.value = 'United Kingdom';
            document.getElementById('businessType').value = '';
            // Reset toggles
            document.getElementById('offersDelivery').checked = false;
            document.getElementById('offersCollection').checked = true;
            if (hasAdditionalLocationsInput) {
                hasAdditionalLocationsInput.checked = false;
            }
            if (depotListEl) {
                depotListEl.innerHTML = '';
            }
            updateAdditionalLocationsVisibility();
            setMultiSelectValues('equipmentSales', []);
            setMultiSelectValues('otherGasesSupplied', []);
            // Reset pricing radio
            document.getElementById('pricingRRP').checked = true;
            document.getElementById('gasCoverageAll').checked = true;
            enforceGasCoverageRules();
            // Reset all checkboxes
            document.querySelectorAll('input[name="gasTypes"], input[name="cylinderSizes"], input[name="paymentMethods"]').forEach(cb => { cb.checked = false; });
            if (gasTypesSearchEl) {
                gasTypesSearchEl.value = '';
                filterGasTypeCards('');
            }
            clearLogoState();
            // Reset hours to all-closed defaults
            document.querySelectorAll('.hours-row').forEach(row => {
                const toggle = row.querySelector('[data-hours-toggle]');
                toggle.checked = false;
                row.classList.add('hours-row--closed');
                row.querySelector('[data-open]').value = '09:00';
                row.querySelector('[data-close]').value = '17:00';
            });
            setHoursError(false);
            updateDeliveryVisibility();
            refreshExperience();
            clearDraft('Draft not saved yet');
            // Scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });

        // Close overlay on background click
        successOverlay.addEventListener('click', (e) => {
            if (e.target === successOverlay) {
                btnSuccessClose.click();
            }
        });

        // ---- Interactive helper events ----
        btnNextRequired.addEventListener('click', jumpToNextRequiredField);

        form.querySelectorAll('input, select, textarea').forEach(control => {
            if (control.dataset.uiControl === 'true') return;
            control.addEventListener('focus', () => {
                const section = control.closest('.form-section');
                if (section) setActiveSection(section);
            });

            control.addEventListener('input', () => {
                refreshExperience();
                scheduleDraftSave();
            });

            control.addEventListener('change', () => {
                refreshExperience();
                scheduleDraftSave();
            });
        });

        const sectionObserver = new IntersectionObserver((entries) => {
            const visible = entries
                .filter(entry => entry.isIntersecting)
                .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
            if (visible) setActiveSection(visible.target);
        }, {
            threshold: [0.2, 0.35, 0.5, 0.7],
            rootMargin: '-15% 0px -45% 0px',
        });

        sectionEls.forEach(section => sectionObserver.observe(section));
        buildSectionJump();
        updateMultiSelectSummary('equipmentSales');
        updateMultiSelectSummary('otherGasesSupplied');
        updateDeliveryVisibility();
        updateAdditionalLocationsVisibility();
        enforceGasCoverageRules();
        setHoursError(false);
        restoreDraftIfAny();
        refreshExperience();
        setActiveSection(sectionEls[0]);

    })();
    
